import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "Work — 444.Scaled",
  description: "Selected work from 444.Scaled. Real systems, real outcomes.",
};

export default function WorkPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
              Work
            </p>
            <h1 className="max-w-[900px] font-display text-[clamp(2.4rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-ink text-balance">
              Real work. <span className="text-coral">Real systems.</span>
            </h1>
            <p className="mt-7 max-w-[640px] text-[18px] leading-[1.8] text-muted">
              The work behind the growth.
            </p>
          </div>
        </section>

        <section className="border-t border-line px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-[1240px] gap-5">
            <Link
              href="/work/nkm-legal"
              className="group grid gap-8 rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_16px_40px_rgba(14,15,20,0.06)] sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:p-10"
            >
              <div>
                <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-coral">NKM Advocates</p>
                <p className="mt-3 text-[14px] text-muted">Law firm · Nairobi, Kenya</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Website", "Revenue operations", "Lead acquisition", "Tracking", "AI assistant"].map((tag) => (
                    <span key={tag} className="rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="font-display text-[clamp(1.7rem,3.8vw,3rem)] font-800 leading-[1.05] tracking-[-0.04em] text-ink">
                  From enquiries to signed clients.
                </h2>
                <p className="mt-4 max-w-[560px] text-[16px] leading-[1.8] text-muted">
                  A new website, a clear lead system, and an AI assistant — built to handle enquiries from Kenya and the diaspora.
                </p>
                <div className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-ink">
                  Read case study
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 rounded-2xl bg-ink px-7 py-10 text-paper sm:px-10 sm:py-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1] tracking-[-0.04em]">
                Want this kind of clarity?
              </h2>
              <p className="mt-4 max-w-[520px] text-[16px] leading-[1.75] text-[#c9c9c4]">
                Tell us what you’re building. We’ll map the next move.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6247]"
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
