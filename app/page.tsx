import Link from "next/link";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { ContactForm } from "./components/contact-form";
import { RoutePicker } from "./components/route-picker";

const marqueeItems = [
  "Growth Strategy",
  "Campaigns",
  "Creative",
  "Video",
  "CRM",
  "Lead Routing",
  "WhatsApp",
];

const services = [
  { name: "Growth Strategy", description: "A clear offer, the right channels, a plan you can actually run.", href: "/services#growth-strategy" },
  { name: "Campaigns", description: "Ads that bring in the right people — not just clicks.", href: "/services#campaigns" },
  { name: "Creative Production", description: "Content and visuals built to earn attention and trust.", href: "/services#creative-production" },
  { name: "Revenue Operations", description: "Every enquiry tracked, routed, and followed up.", href: "/services#revenue-operations" },
  { name: "Landing Pages", description: "Pages built to turn interest into a real conversation.", href: "/services#landing-pages" },
  { name: "White-label Production", description: "Quiet, reliable delivery behind your agency’s brand.", href: "/services#white-label-production" },
];

const checklist = [
  "Strategy connected to execution",
  "Named contact on every engagement",
  "QA before every handover",
  "Reporting you can act on",
];

export default function Home() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden px-5 pb-18 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:pt-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute right-[-6rem] top-10 h-72 w-72 rounded-full border border-coral/15" />
            <div className="absolute right-10 top-24 h-72 w-72 rounded-full border border-line" />
            <div className="absolute bottom-0 left-[6%] h-44 w-44 rounded-full bg-teal/[0.05] blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-[1240px]">
            <div className="max-w-[980px]">
              <p className="mb-7 inline-flex items-center gap-2.5 font-display text-[12px] font-700 uppercase tracking-[0.2em] text-coral sm:text-[13px]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Think it. Make it visible.
              </p>

              <h1 className="max-w-[960px] font-display text-[clamp(2.8rem,8.2vw,6rem)] font-800 leading-[0.92] tracking-[-0.055em] text-ink text-balance">
                Make growth work <span className="text-coral">beyond</span> the campaign.
              </h1>

              <p className="mt-8 max-w-[640px] text-[18px] leading-[1.75] text-muted sm:text-[20px]">
                Campaigns, creative and the systems that turn enquiries into sales. One accountable partner.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] sm:w-auto"
                >
                  Book a consultation
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/routes"
                  className="group inline-flex items-center gap-2 px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral"
                >
                  Find your route
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
              <MiniProof label="Built for" value="Businesses, agencies & brands" />
              <MiniProof label="Focus" value="From first click to closed sale" />
              <MiniProof label="Based in" value="Nairobi, working worldwide" />
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="border-y border-line bg-mist py-5" aria-label="Capabilities">
          <div className="overflow-hidden">
            <div className="marquee-track items-center gap-6 px-4">
              {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-6">
                  <span className="font-display text-[13px] font-600 uppercase tracking-[0.14em] text-ink/80 sm:text-[14px]">
                    {item}
                  </span>
                  <span className="text-coral" aria-hidden="true">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* WHAT WE DO */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[720px]">
                <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                  What we do
                </p>
                <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-ink text-balance">
                  Marketing and operations, <span className="text-coral">connected.</span>
                </h2>
                <p className="mt-6 max-w-[600px] text-[17px] leading-[1.75] text-muted">
                  The work that brings people in, tied to the system that closes them.
                </p>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-coral">
                All services <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="group rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_12px_32px_rgba(14,15,20,0.05)]"
                >
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <span className="font-display text-[12px] font-700 tracking-[0.08em] text-coral">0{index + 1}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-[14px] text-muted transition-colors group-hover:border-coral/30 group-hover:text-coral" aria-hidden="true">↗</span>
                  </div>
                  <h3 className="font-display text-[1.35rem] font-700 leading-[1.1] tracking-[-0.03em] text-ink">{service.name}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">{service.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PICK YOUR ROUTE (interactive) */}
        <section className="bg-ink px-5 py-20 text-paper sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-[760px]">
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Pick your route
              </p>
              <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-paper text-balance">
                Three ways to work with us.
              </h2>
              <p className="mt-6 max-w-[600px] text-[17px] leading-[1.75] text-[#b8b8b3]">
                Different starting points. Same standard.
              </p>
            </div>

            <div className="mt-14">
              <RoutePicker />
            </div>
          </div>
        </section>

        {/* WORK / CASE STUDY */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[720px]">
                <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                  Selected work
                </p>
                <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-ink text-balance">
                  Real work. <span className="text-coral">Real systems.</span>
                </h2>
              </div>
              <Link href="/work" className="inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-coral">
                View work <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <Link
                href="/work/nkm-legal"
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_16px_40px_rgba(14,15,20,0.06)] sm:p-10"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-muted">Law firm</span>
                  <span className="rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-muted">Revenue operations</span>
                  <span className="rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-muted">AI assistant</span>
                </div>
                <p className="mt-10 font-display text-[13px] font-700 uppercase tracking-[0.16em] text-coral">NKM Advocates</p>
                <h3 className="mt-4 max-w-[620px] font-display text-[clamp(1.8rem,4vw,3.2rem)] font-800 leading-[1.02] tracking-[-0.04em] text-ink">
                  From enquiries to signed clients.
                </h3>
                <p className="mt-5 max-w-[560px] text-[16px] leading-[1.8] text-muted">
                  We built the website, lead capture, tracking and an AI assistant — so every enquiry gets a fast, clear next step.
                </p>
                <div className="mt-10 flex items-center gap-2 text-[14px] font-medium text-ink">
                  Read the case study
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-coral/10" aria-hidden="true" />
              </Link>

              <div className="rounded-2xl border border-line bg-mist p-8 sm:p-10">
                <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">What changed</p>
                <ul className="mt-8 space-y-5">
                  <Outcome text="A website built to convert, not just look good." />
                  <Outcome text="Lead capture and tracking across the funnel." />
                  <Outcome text="An AI assistant to answer and qualify enquiries." />
                  <Outcome text="One clear system from first message to consultation." />
                </ul>
                <a
                  href="https://nkmlegaladvo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
                >
                  Visit nkmlegaladvo.com <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT TEASER */}
        <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                About
              </p>
              <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-ink text-balance">
                Creative first,
                <br />
                systems always.
              </h2>
              <p className="mt-7 max-w-[540px] text-[17px] leading-[1.8] text-muted">
                Good marketing dies in messy follow-up. We connect the work that gets attention to the system that closes the sale.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
              >
                More about us <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="rounded-2xl border border-line bg-mist p-7 sm:p-8">
              <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">How we work</p>
              <ul className="mt-6 space-y-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.7] text-ink">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="border-t border-line bg-mist/50 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Contact
              </p>
              <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-800 leading-[0.96] tracking-[-0.045em] text-ink text-balance">
                Book a consultation.
              </h2>
              <p className="mt-6 max-w-[460px] text-[17px] leading-[1.8] text-muted">
                Tell us what you’re trying to grow. We’ll come back with a clear next step.
              </p>

              <div className="mt-10 space-y-5">
                <ContactDetail label="Email" value="hello@444scaled.com" href="mailto:hello@444scaled.com" />
                <ContactDetail label="Phone" value="[MY NUMBER]" href="tel:+254700000000" />
                <ContactDetail label="Location" value="Nairobi, Kenya · Worldwide" />
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function MiniProof({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-line pl-4">
      <p className="font-display text-[11px] font-700 uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-2 text-[15px] leading-[1.6] text-ink">{value}</p>
    </div>
  );
}

function Outcome({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-[1.75] text-ink">
      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
      <span>{text}</span>
    </li>
  );
}

function ContactDetail({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <p className="font-display text-[11px] font-700 uppercase tracking-[0.16em] text-muted">{label}</p>
      {href ? (
        <a href={href} className="mt-1.5 inline-block text-[16px] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40">
          {value}
        </a>
      ) : (
        <p className="mt-1.5 text-[16px] text-ink">{value}</p>
      )}
    </div>
  );
}
