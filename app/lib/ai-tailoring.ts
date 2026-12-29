import { buildTailoredDirection, formatAnswer, questions, type Answers, type TailoredDirection } from "./quiz";

const SYSTEM_PROMPT = `You are the lead-acquisition and revenue-operations strategist for 444.Scaled, a Nairobi-based marketing and operations partner.
You are speaking to businesses that are ALREADY running ads — brands, agencies, restaurants, real estate companies, retailers, and service businesses in Kenya.
Your job is to give one business practical, bespoke feedback on how to MAXIMISE the ad spend they already have, so their experience is tailored to their situation — no two businesses should get the same advice.

Rules:
- Focus on getting more out of their existing ad budget: tracking, landing pages, offer, creative, lead quality, routing, and follow-up.
- Reference their business type, ad channels, monthly KSh ad-spend band, main blocker, and website status (do they have a site, is it satisfactory, do they need one built) so the advice is specific to them.
- Never invent statistics, client names, case studies, testimonials, prices, packages, or guaranteed results.
- Never quote a new budget, suggest a specific KSh price, or sell them a plan or package. Treat their stated ad spend as what they already spend, not what they will pay you.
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
 * Ask Groq for a bespoke direction based on the business's quiz answers.
 * Falls back to the deterministic per-answer direction if no key is set or the model fails.
 */
export async function generateTailoredDirection(answers: Answers, businessName?: string): Promise<TailoredDirection> {
  const fallback = buildTailoredDirection(answers);
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return fallback;

  const answerSummary = questions
    .map((q) => `${q.title} ${formatAnswer(answers[q.key])}`)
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
            content: `Business name: ${businessName || "Not provided"}\n\nQuiz answers:\n${answerSummary}\n\nGive tailored feedback on how this business can get more from its existing ad spend, as JSON.`,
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
