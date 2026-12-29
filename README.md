# 444.Scaled

Marketing and operations site for 444.Scaled — built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Pages

- `/` — Home
- `/quiz` — 2-minute get-to-know-you quiz for businesses already running ads (KSh ad spend, tailored direction to maximise it)
- `/services` — Services
- `/routes` — Ways to work together
- `/about` — About
- `/work` — Selected work
- `/work/nkm-legal` — NKM Advocates case study
- `/contact` — Consultation form

WhatsApp: `0185929390` (`https://wa.me/254185929390`).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Forms (Resend) and alerts (Telegram)

The contact form posts to `/api/contact` and the quiz posts to `/api/quiz`. Both send to `hello@444scaled.com` using [Resend](https://resend.com). The quiz uses Groq (`app/lib/ai-tailoring.ts`) to generate bespoke lead-acquisition feedback from each person's answers, shows it immediately on the results screen, and emails it to them.

Create a local `.env.local` (never commit it) based on `.env.example`:

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=hello@444scaled.com
CONTACT_FROM_EMAIL="444.Scaled <onboarding@resend.dev>"

# AI-tailored quiz feedback (Groq)
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b

# Optional Telegram notification on every submission
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
```

Notes:
- `RESEND_API_KEY` is required for email delivery.
- `CONTACT_FROM_EMAIL` must use a sender/domain verified in Resend (the default onboarding sender works for testing to your own email).
- `GROQ_API_KEY` powers the AI assistant; if missing or the request fails, `buildTailoredDirection` in `app/lib/quiz.ts` provides a tailored fallback so the quiz still works.
- `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` are optional; when set, every quiz or contact submission sends a Telegram alert. Missing or failing Telegram config never blocks a submission.
- Both API routes validate inputs, include a honeypot field, and return clear success/error states to the UI. Secrets are never committed.

## Build

```bash
npm run lint
npm run build
```
