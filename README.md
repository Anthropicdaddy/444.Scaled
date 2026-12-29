# 444.Scaled

Marketing and operations site for 444.Scaled — built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Pages

- `/` — Home (hero, services overview, routes, about teaser, contact form)
- `/services` — Service details
- `/routes` — Ways to work together
- `/about` — About 444.Scaled
- `/contact` — Consultation form

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form (Resend)

The contact form posts to `/api/contact` and sends enquiries to `hello@444scaled.com` using [Resend](https://resend.com).

Create a local `.env.local` (never commit it) based on `.env.example`:

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=hello@444scaled.com
CONTACT_FROM_EMAIL="444.Scaled <onboarding@resend.dev>"
```

Notes:
- `RESEND_API_KEY` is required for delivery.
- `CONTACT_FROM_EMAIL` must use a sender/domain verified in Resend (the default onboarding sender works for testing to your own email).
- The API route validates inputs and returns clear success/error states to the UI.

## Build

```bash
npm run lint
npm run build
```
