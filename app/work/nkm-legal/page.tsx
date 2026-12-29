import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";

export const metadata: Metadata = {
  title: "NKM Advocates — Case Study | 444.Scaled",
  description:
    "How 444.Scaled helped NKM Advocates connect their website, lead acquisition, tracking and an AI assistant into one revenue system.",
};

const delivered = [
  "Website built to turn visits into consultations",
  "Lead capture that qualifies enquiries before the call",
  "Tracking across the funnel, from first touch to booking",
  "Revenue operations to keep follow-up clear and fast",
  "An AI assistant to answer questions and route enquiries",
  "A simple flow for local and diaspora clients",
];

export default function NKMLegalCaseStudy() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px]">
            <Link href="/work" className="inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink">
              <span aria-hidden="true">←</span> Back to work
            </Link>

            <div className="mt-8 max-w-[980px]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-coral/20 bg-coral/[0.06] px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-coral">Case study</span>
                <span className="rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-muted">Law firm</span>
                <span className="rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-muted">Nairobi · Worldwide clients</span>
              </div>

              <p className="mt-8 font-display text-[13px] font-700 uppercase tracking-[0.18em] text-muted">NKM Advocates</p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,7vw,5.2rem)] font-800 leading-[0.93] tracking-[-0.055em] text-ink text-balance">
                From enquiries to <span className="text-coral">signed clients.</span>
              </h1>
              <p className="mt-7 max-w-[700px] text-[18px] leading-[1.8] text-muted">
                NKM Advocates needed more than a website. They needed a system that captures interest, handles questions fast, and turns enquiries into consultations.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="https://nkmlegaladvo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] sm:w-auto"
                >
                  Visit nkmlegaladvo.com <span aria-hidden="true">↗</span>
                </a>
                <Link href="/contact" className="inline-flex items-center gap-2 px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral">
                  Build something like this <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/50 px-5 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1240px] gap-8 md:grid-cols-3">
            <Fact label="Client" value="NKM Advocates" />
            <Fact label="Focus" value="Revenue operations & lead acquisition" />
            <Fact label="Built" value="Website, tracking, lead system, AI assistant" />
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                The challenge
              </p>
              <h2 className="font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-800 leading-[1] tracking-[-0.04em] text-ink">
                Good enquiries were getting lost.
              </h2>
            </div>
            <div className="space-y-5 text-[16px] leading-[1.85] text-muted">
              <p>
                The firm serves clients in Kenya and abroad. People were reaching out with real intent — but the path from “I need help” to a booked consultation wasn’t tight enough.
              </p>
              <p>
                The goal was simple: make it easy to enquire, easy to respond, and easy to see what’s working.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto grid max-w-[1240px] gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-7 sm:p-8">
              <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-coral">What we built</p>
              <ul className="mt-6 space-y-4">
                {delivered.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.75] text-ink">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-ink p-7 text-paper sm:p-8">
              <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-[#8f8f8a]">Why it works</p>
              <div className="mt-6 space-y-6">
                <Point title="Fast answers" text="The AI assistant handles common questions and guides people to the right next step." />
                <Point title="Clear follow-up" text="Every enquiry has a path. No more guessing who to reply to or when." />
                <Point title="Visibility" text="Tracking shows where leads come from and where they drop off." />
              </div>
              <div className="mt-10 border-t border-white/10 pt-6">
                <a
                  href="https://nkmlegaladvo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-paper underline decoration-white/20 underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
                >
                  See the live site <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-mist px-7 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1] tracking-[-0.04em] text-ink">
                Need the same, for your business?
              </h2>
              <p className="mt-4 max-w-[560px] text-[16px] leading-[1.75] text-muted">
                We’ll connect your marketing to the system behind it.
              </p>
            </div>
            <Link
              href="/contact?route=For%20Businesses"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
            >
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-line pl-5">
      <p className="font-display text-[11px] font-700 uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-2 text-[16px] leading-[1.7] text-ink">{value}</p>
    </div>
  );
}

function Point({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <p className="font-display text-[1.05rem] font-700 tracking-[-0.02em] text-paper">{title}</p>
      <p className="mt-2 text-[15px] leading-[1.75] text-[#c9c9c4]">{text}</p>
    </div>
  );
}
