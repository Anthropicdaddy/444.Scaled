import { NextResponse } from "next/server";
import { generateTailoredDirection } from "../../lib/ai-tailoring";
import { formatAnswer, isValidAnswers, questions, type Answers } from "../../lib/quiz";
import { notifyTelegram } from "../../lib/notify-telegram";

type QuizPayload = {
  answers?: unknown;
  firstName?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  consent?: boolean;
  company?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: QuizPayload;
  try {
    body = (await request.json()) as QuizPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const honeypot = clean(body.company, 50);
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!isValidAnswers(body.answers)) {
    return NextResponse.json({ ok: false, error: "Please complete all quiz questions." }, { status: 400 });
  }

  const firstName = clean(body.firstName, 100);
  const businessName = clean(body.businessName, 150);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);

  if (firstName.length < 2) {
    return NextResponse.json({ ok: false, error: "Please provide your first name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please provide a valid email address." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: "Please check the consent box to continue." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "hello@444scaled.com";
  const from = process.env.CONTACT_FROM_EMAIL || "444.Scaled <onboarding@resend.dev>";
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Missing RESEND_API_KEY for quiz submission.");
    return NextResponse.json(
      { ok: false, error: "This form isn’t configured yet. Please email hello@444scaled.com directly." },
      { status: 500 }
    );
  }

  const answers: Answers = body.answers;
  const direction = await generateTailoredDirection(answers, businessName);
  const rows = questions.map((q) => `${q.title}: ${formatAnswer(answers[q.key])}`);
  const subject = `444.Scaled quiz — ${businessName || firstName} (${answers.adSpend})`;
  const text = [
    "New 444.Scaled 2-minute quiz submission",
    "",
    `First name: ${firstName}`,
    `Business: ${businessName || "Not provided"}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || "Not provided"}`,
    "",
    ...rows,
    "",
    "Tailored direction:",
    direction.focusTitle,
    direction.focusBody,
    ...direction.actions.map((action) => `- ${action}`),
  ].join("\n");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0E0F14;line-height:1.6;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:20px;">New 444.Scaled 2-minute quiz submission</h2>
      <table style="border-collapse:collapse;width:100%;margin-bottom:20px">
        <tr><td style="padding:8px 0;color:#5d5e63;width:150px;vertical-align:top;">First name</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(firstName)}</td></tr>
        <tr><td style="padding:8px 0;color:#5d5e63;vertical-align:top;">Business</td><td style="padding:8px 0;">${escapeHtml(businessName || "Not provided")}</td></tr>
        <tr><td style="padding:8px 0;color:#5d5e63;vertical-align:top;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:8px 0;color:#5d5e63;vertical-align:top;">Phone / WhatsApp</td><td style="padding:8px 0;">${escapeHtml(phone || "Not provided")}</td></tr>
      </table>
      <div style="padding:16px 18px;background:#F0EFEA;border-radius:12px;">
        <div style="font-size:12px;color:#5d5e63;margin-bottom:10px;text-transform:uppercase;letter-spacing:0.04em;">Quiz answers</div>
        ${questions
          .map(
            (q) =>
              `<p style="margin:0 0 10px;"><strong>${escapeHtml(q.title)}</strong><br />${escapeHtml(formatAnswer(answers[q.key]))}</p>`
          )
          .join("")}
      </div>
      <div style="padding:16px 18px;margin-top:16px;border:1px solid rgba(14,15,20,0.12);border-radius:12px;">
        <div style="font-size:12px;color:#5d5e63;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.04em;">Tailored direction</div>
        <p style="margin:0 0 8px;font-weight:600;">${escapeHtml(direction.focusTitle)}</p>
        <p style="margin:0 0 10px;">${escapeHtml(direction.focusBody)}</p>
        <ul>${direction.actions.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
      </div>
    </div>
  `;

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject,
      text,
      html,
    }),
  });

  if (!resendResponse.ok) {
    const errText = await resendResponse.text().catch(() => "");
    console.error("Resend error:", resendResponse.status, errText);
    return NextResponse.json(
      { ok: false, error: "We couldn’t send your answers right now. Please email hello@444scaled.com directly." },
      { status: 502 }
    );
  }

  // Immediate tailored feedback to the business that completed the quiz.
  const feedbackText = [
    `Hi ${firstName},`,
    "",
    `Thanks for telling us about ${businessName || "your business"}. Here's where we'd start to get more from the ad spend you already have:`,
    "",
    direction.focusTitle,
    direction.focusBody,
    "",
    ...direction.actions.map((action) => `- ${action}`),
    "",
    "We'll be in touch to tailor this to your business. You can also reach us on WhatsApp at 0185929390 or email hello@444scaled.com.",
    "",
    "444.Scaled — We close. You cash in.",
  ].join("\n");

  try {
    const feedbackResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        reply_to: to,
        subject: "Your tailored direction from 444.Scaled",
        text: feedbackText,
        html: `<div style="font-family:Inter,Arial,sans-serif;color:#0E0F14;line-height:1.7;max-width:640px"><p>Hi ${escapeHtml(firstName)},</p><p>Thanks for telling us about ${escapeHtml(businessName || "your business")}. Here's where we'd start to get more from the ad spend you already have:</p><h2 style="font-size:20px;margin:20px 0 8px;">${escapeHtml(direction.focusTitle)}</h2><p>${escapeHtml(direction.focusBody)}</p><ul>${direction.actions.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul><p>We'll be in touch to tailor this to your business. You can also reach us on WhatsApp at 0185929390 or email hello@444scaled.com.</p><p>444.Scaled — We close. You cash in.</p></div>`,
      }),
    });
    if (!feedbackResponse.ok) {
      console.error("Resend feedback email error:", feedbackResponse.status, await feedbackResponse.text().catch(() => ""));
    }
  } catch (error) {
    console.error("Resend feedback email failed:", error);
  }

  await notifyTelegram(
    `New 444.Scaled quiz submission\nName: ${firstName}\nBusiness: ${businessName || "—"}\nEmail: ${email}\nPhone: ${phone || "—"}\nType: ${answers.businessType}\nChannels: ${formatAnswer(answers.channels)}\nMonthly ad spend: ${answers.adSpend}\nBlocker: ${answers.blocker}\nGoal: ${answers.goal}\nDirection: ${direction.focusTitle}`
  );

  return NextResponse.json({ ok: true, direction });
}
