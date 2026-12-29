import { buildTailoredDirection, questions, type Answers, type TailoredDirection } from "./quiz";

const SYSTEM_PROMPT = `You are the lead-acquisition strategist for 444.Scaled, a Nairobi-based marketing and revenue operations partner.
Your job is to give one person practical, bespoke feedback based on their quiz answers so their experience is tailored to their business — no two businesses should get the same advice.

Rules:
- Focus on acquiring more leads and turning conversations into sales, grounded in what they actually answered.
- Never invent statistics, client names, case studies, testimonials, prices, packages, or guaranteed results.
- Never sell them a "30-day plan" or any product; this is honest, useful guidance only.
- Be direct, specific, and concise. Plain text only, no markdown, no emojis.
- Return ONLY valid JSON with these exact keys:
  "headline" (short sentence, e.g. "Here's where we'd start."),
  "focusTitle" (3-6 words naming the main priority),
  "focusBody" (1-2 sentences explaining the priority for their situation),
  "actions" (array of 2-4 short, concrete next steps tailored to their answers).`;

function toText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "object" && part && "text" in part ? String((part as { text: unknown }).text) : ""))
      .join("");
  }
  return "";
}

function parseDirection(raw: string): TailoredDirection | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) return null;

  try {
    const parsed = JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
    const headline = typeof parsed.headline === "string" ? parsed.headline.trim().slice(0, 140) : "";
    const focusTitle = typeof parsed.focusTitle === "string" ? parsed.focusTitle.trim().slice(0, 100) : "";
    const focusBody = typeof parsed.focusBody === "string" ? parsed.focusBody.trim().slice(0, 600) : "";
    const actions = Array.isArray(parsed.actions)
      ? parsed.actions
          .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
          .slice(0, 4)
          .map((item) => item.trim().slice(0, 300))
      : [];

    if (!focusTitle || !focusBody || actions.length === 0) return null;
    return { headline: headline || "Here's where we'd start.", focusTitle, focusBody, actions };
  } catch {
    return null;
  }
}

/**
 * Ask Groq for a bespoke direction based on the quiz answers.
 * Falls back to the deterministic per-answer direction if no key is set or the model fails.
 */
export async function generateTailoredDirection(answers: Answers, firstName?: string): Promise<TailoredDirection> {
  const fallback = buildTailoredDirection(answers);
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return fallback;

  const answerSummary = questions
    .map((q) => `${q.title} ${answers[q.key]}`)
    .join("\n");

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        temperature: 0.4,
        max_tokens: 800,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `First name: ${firstName || "Not provided"}\n\nQuiz answers:\n${answerSummary}\n\nGive tailored lead-acquisition feedback for this person's business as JSON.`,
          },
        ],
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!res.ok) {
      console.error("Groq API error:", res.status, await res.text().catch(() => ""));
      return fallback;
    }

    const payload = (await res.json()) as {
      choices?: { message?: { content?: unknown } }[];
    };
    const content = toText(payload.choices?.[0]?.message?.content);
    return parseDirection(content) || fallback;
  } catch (error) {
    console.error("Groq tailoring failed:", error);
    return fallback;
  }
}
