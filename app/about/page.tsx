import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "About — 444.Scaled",
  description: "Creative first, systems always. 444.Scaled connects marketing to the system behind the sale.",
};

const checklist = [
  "Strategy connected to execution",
  "Named contact on every engagement",
  "QA before every handover",
  "Reporting you can act on",
];

const principles = [
  {
    title: "One accountable partner",
    description: "Campaigns, creative and operations under one roof. No gaps to manage.",
  },
  {
    title: "Built to be used",
    description: "Not just nice to look at. Clear, usable, and tied to the outcome.",
  },
  {
    title: "Honest numbers",
    description: "The signals that help you decide. Nothing dressed up.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
              About
            </p>
            <h1 className="max-w-[900px] font-display text-[clamp(2.4rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-ink text-balance">
              Creative first,
              <br />
              systems <span className="text-coral">always.</span>
            </h1>
            <p className="mt-7 max-w-[640px] text-[18px] leading-[1.8] text-muted">
              Good marketing loses value when the follow-up is messy. We connect the work that gets attention to the system that closes the sale.
            </p>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-800 leading-[1] tracking-[-0.04em] text-ink">
                The work should connect.
              </h2>
              <p className="mt-6 max-w-[540px] text-[16px] leading-[1.85] text-muted">
                A campaign brings people in. A system decides what happens next. When they’re split, leads go cold and nobody knows why.
              </p>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.85] text-muted">
                We put strategy, creative, campaigns and revenue operations in one place. Fewer handoffs. Clearer decisions. Momentum after launch.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-white p-7 sm:p-8">
              <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">What you can expect</p>
              <ul className="mt-6 space-y-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.7] text-ink">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-[680px]">
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                How we think
              </p>
              <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-ink text-balance">
                Clear work. No loose ends.
              </h2>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {principles.map((principle, index) => (
                <article key={principle.title} className="rounded-2xl border border-line bg-white p-7">
                  <span className="font-display text-[12px] font-700 tracking-[0.08em] text-coral">0{index + 1}</span>
                  <h3 className="mt-6 font-display text-[1.5rem] font-700 leading-[1.15] tracking-[-0.03em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.75] text-muted">{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 rounded-2xl bg-ink px-7 py-10 text-paper sm:px-10 sm:py-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1] tracking-[-0.04em]">Ready to make it work?</h2>
              <p className="mt-4 max-w-[520px] text-[16px] leading-[1.75] text-[#c9c9c4]">Tell us what you’re building. We’ll point you to the right route.</p>
            </div>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6247]">
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
