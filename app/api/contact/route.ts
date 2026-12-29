import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { notifyTelegram } from "../../lib/notify-telegram";

type ContactPayload = {
  name?: string;
  email?: string;
  route?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = { name: 100, email: 200, route: 120, message: 4000 };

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
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const route = clean(body.route, MAX.route);
  const message = clean(body.message, MAX.message);
  const honeypot = clean((body as Record<string, unknown>).company, 50);

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please provide your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please provide a valid email address." }, { status: 400 });
  }
  if (route.length < 2) {
    return NextResponse.json({ ok: false, error: "Please select a route." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ ok: false, error: "Please add a bit more detail to your message." }, { status: 400 });
  }

  // Gmail SMTP configuration
  const smtpUser = process.env.GMAIL_USER;
  const smtpPass = process.env.GMAIL_APP_PASSWORD;

  if (!smtpUser || !smtpPass) {
    console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD for contact form submission.");
    return NextResponse.json(
      { ok: false, error: "This form isn't configured yet. Please email hello@444scaled.com directly." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const to = process.env.CONTACT_TO_EMAIL || "hello@444scaled.com";
  const from = `"444.Scaled" <${smtpUser}>`;

  const subject = `444.Scaled enquiry — ${name}`;

  const text = [
    "New 444.Scaled website enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Route: ${route}`,
    "",
    "What are you trying to grow?",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0E0F14;line-height:1.6;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:20px;">New 444.Scaled website enquiry</h2>
      <table style="border-collapse:collapse;width:100%;margin-bottom:20px">
        <tr><td style="padding:8px 0;color:#5d5e63;width:140px;vertical-align:top;">Name</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px 0;color:#5d5e63;vertical-align:top;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:8px 0;color:#5d5e63;vertical-align:top;">Route</td><td style="padding:8px 0;">${escapeHtml(route)}</td></tr>
      </table>
      <div style="padding:16px 18px;background:#F0EFEA;border-radius:12px;">
        <div style="font-size:12px;color:#5d5e63;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.04em;">What are you trying to grow?</div>
        <div style="white-space:pre-wrap;">${escapeHtml(message)}</div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error("SMTP error:", error);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message right now. Please email hello@444scaled.com directly." },
      { status: 502 }
    );
  }

  await notifyTelegram(`New 444.Scaled enquiry\nName: ${name}\nEmail: ${email}\nRoute: ${route}\nMessage: ${message.slice(0, 500)}`);

  return NextResponse.json({ ok: true });
}
