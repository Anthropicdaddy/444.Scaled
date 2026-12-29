import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "Contact — 444.Scaled",
  description:
    "Share your business context so we can give you tailored guidance — no forms, no sales pitch.",
};

export default function ContactPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main className="px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-[860px]">
          <p className="mb-5 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
            Share your business context
          </p>
          <h1 className="font-display text-[clamp(2.4rem,6.5vw,4.5rem)] font-800 leading-[0.96] tracking-[-0.05em] text-ink text-balance">
            Tell us about your business
          </h1>
          <p className="mt-6 max-w-[640px] text-[17px] leading-[1.75] text-muted">
            We will give you immediate, tailored guidance on how to get more from what you already have.
            No obligation, no sales pitch — just honest insights.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
            >
              Take the 2-minute quiz
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}