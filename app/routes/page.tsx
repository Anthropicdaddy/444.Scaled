import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "Routes — 444.Scaled",
  description:
    "Three ways to work with 444.Scaled: Growth + Revenue Operations for businesses, production partnerships for agencies, and creative & branding for brands.",
};

const routes = [
  {
    id: "businesses",
    label: "For Businesses",
    title: "Growth + Revenue Operations",
    intro:
      "For teams that are already marketing and getting enquiries — but need the campaign and the system behind it to work together.",
    points: [
      "Growth strategy tied to a clear offer and conversion path",
      "Campaigns and creative built to generate the right enquiries",
      "CRM, lead routing and follow-up workflows",
      "Reporting that shows what moved, not just what was clicked",
    ],
    cta: "Book a consultation",
  },
  {
    id: "agencies",
    label: "For Agencies",
    title: "Production partnerships",
    intro:
      "For agencies that need reliable delivery capacity behind their brand. We fit into your process, protect your client relationship, and start with a paid pilot.",
    points: [
      "White-label creative and production support",
      "Clear scopes, timelines and handovers",
      "A named contact and QA before every delivery",
      "Paid pilot first, then a steady production rhythm",
    ],
    cta: "Start with a pilot",
  },
  {
    id: "brands",
    label: "For Brands",
    title: "Creative & branding",
    intro:
      "For brands that need to look sharper, sound clearer and show up consistently — from identity to the campaigns that carry it.",
    points: [
      "Brand direction and visual identity",
      "Campaign creative and content systems",
      "Launch assets across the channels that matter",
      "A consistent look and voice people remember",
    ],
    cta: "Talk about your brand",
  },
];

export default function RoutesPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="bg-ink px-5 pb-16 pt-16 text-paper sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
              Pick your route
            </p>
            <h1 className="max-w-[980px] font-display text-[clamp(2.4rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-paper text-balance">
              Three ways to work with us.
            </h1>
            <p className="mt-7 max-w-[680px] text-[18px] leading-[1.8] text-[#c9c9c4]">
              Same standard, different starting points. Pick the route that matches where you are now.
            </p>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-6">
            {routes.map((route, index) => (
              <article
                key={route.id}
                id={route.id}
                className={`scroll-mt-28 grid gap-8 rounded-2xl border p-7 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10 ${
                  index === 0 ? "border-ink/10 bg-mist" : "border-line bg-white"
                }`}
              >
                <div>
                  <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-coral">
                    {route.label}
                  </p>
                  <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-800 leading-[1] tracking-[-0.04em] text-ink text-balance">
                    {route.title}
                  </h2>
                  <p className="mt-6 max-w-[500px] text-[16px] leading-[1.8] text-muted">
                    {route.intro}
                  </p>
                  <Link
                    href={`/contact?route=${encodeURIComponent(route.label)}`}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
                  >
                    {route.cta} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="lg:border-l lg:border-line lg:pl-12">
                  <p className="font-display text-[11px] font-700 uppercase tracking-[0.16em] text-muted">
                    What you get
                  </p>
                  <ul className="mt-5 space-y-4">
                    {route.points.map((point) => (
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
          <div className="mx-auto max-w-[1240px] rounded-2xl border border-line bg-white px-7 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                  Not sure which one?
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1] tracking-[-0.04em] text-ink">
                  We’ll help you pick the right starting point.
                </h2>
                <p className="mt-4 max-w-[600px] text-[16px] leading-[1.75] text-muted">
                  A short consultation is enough to figure out what you need now — and what can wait.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-coral px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6247]"
              >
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
