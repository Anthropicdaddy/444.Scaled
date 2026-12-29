import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "Services — 444.Scaled",
  description:
    "Growth strategy, campaigns, creative, revenue operations, landing pages and white-label production.",
};

const services = [
  {
    id: "growth-strategy",
    number: "01",
    name: "Growth Strategy",
    description: "Know what to say, where to show up, and what to do next.",
    points: ["Positioning and offer", "Channel plan that fits the budget", "A clear path from click to sale"],
  },
  {
    id: "campaigns",
    number: "02",
    name: "Campaigns",
    description: "Get in front of the right people and bring them in.",
    points: ["Paid and organic campaigns", "Messaging that matches the offer", "Ongoing tuning based on results"],
  },
  {
    id: "creative-production",
    number: "03",
    name: "Creative Production",
    description: "Work that looks good and does its job.",
    points: ["Ads and social content", "Video and short-form", "Assets built for the channels you use"],
  },
  {
    id: "revenue-operations",
    number: "04",
    name: "Revenue Operations",
    description: "Make sure every enquiry gets handled.",
    points: ["CRM and lead routing", "WhatsApp and follow-up flows", "Tracking from enquiry to sale"],
  },
  {
    id: "landing-pages",
    number: "05",
    name: "Landing Pages",
    description: "One page. One goal. Fewer drop-offs.",
    points: ["Sharp copy and structure", "Fast and mobile-first", "Connected to your forms and CRM"],
  },
  {
    id: "white-label-production",
    number: "06",
    name: "White-label Production",
    description: "Extra hands for your agency. Your brand, our delivery.",
    points: ["Quiet delivery under your name", "Clear scopes and deadlines", "QA before it reaches your client"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
              Services
            </p>
            <h1 className="max-w-[980px] font-display text-[clamp(2.4rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-ink text-balance">
              Marketing and operations, <span className="text-coral">connected.</span>
            </h1>
            <p className="mt-7 max-w-[640px] text-[18px] leading-[1.8] text-muted">
              Six ways we help. Use one, or connect them all.
            </p>
          </div>
        </section>

        <section className="border-t border-line px-5 py-10 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1240px] gap-5">
            {services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 grid gap-8 rounded-2xl border border-line bg-white p-7 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-[12px] font-700 tracking-[0.08em] text-coral">{service.number}</span>
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1] tracking-[-0.04em] text-ink">
                    {service.name}
                  </h2>
                  <p className="mt-5 max-w-[460px] text-[16px] leading-[1.8] text-muted">{service.description}</p>
                </div>
                <div className="lg:border-l lg:border-line lg:pl-12">
                  <p className="font-display text-[11px] font-700 uppercase tracking-[0.16em] text-muted">What this includes</p>
                  <ul className="mt-5 space-y-4">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[15px] leading-[1.75] text-ink">
                        <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 rounded-2xl bg-ink px-7 py-10 text-paper sm:px-10 sm:py-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1] tracking-[-0.04em]">
                Not sure where to start?
              </h2>
              <p className="mt-4 max-w-[520px] text-[16px] leading-[1.75] text-[#c9c9c4]">
                Pick the route that fits. We’ll handle the rest.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/routes" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[14px] font-medium text-paper transition-colors hover:border-white/50 hover:bg-white/5">
                Find your route
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6247]">
                Book a consultation <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
