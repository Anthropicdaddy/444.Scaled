import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "About — 444.Scaled",
  description:
    "Creative first, systems always. 444.Scaled helps connect the work that moves your business forward.",
};

const checklist = [
  "Strategy connected to execution",
  "Named contact on every engagement",
  "QA before every handover",
  "Reporting you can act on",
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
              About
            </p>
            <h1 className="max-w-[900px] font-display text-[clamp(2.4rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-ink text-balance">
              Creative first,
              <br />
              systems <span className="text-coral">always.</span>
            </h1>
            <p className="mt-7 max-w-[640px] text-[18px] leading-[1.8] text-muted">
              Good marketing loses value when the follow-up is messy. We connect the work that gets attention to the system that moves things forward.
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
                A campaign brings people in. A system decides what happens next. When they are split, opportunities can go cold and nobody knows why.
              </p>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.85] text-muted">
                We put strategy, creative, campaigns and revenue operations in one place. Fewer handoffs. Clearer directions. Sustainable momentum.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-white p-7 sm:p-8">
              <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">What you can expect</p>
              <ul className="mt-6 space-y-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.7] text-ink">
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[680px]">
            <div>
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                How we think
              </p>
              <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-ink text-balance">
                Want to explore where to start?
              </h2>
              <p className="mt-4 max-w-[520px] text-[16px] leading-[1.75] text-[#c9c9c4]">
                Share your context. We point you to the right route.
              </p>
            </div>
            <div>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6247]"
              >
                Share your context
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral"
              >
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}