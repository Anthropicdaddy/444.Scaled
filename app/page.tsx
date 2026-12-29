import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { ContactForm } from "./components/contact-form";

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
  {
    name: "Growth Strategy",
    description:
      "Clear positioning, offers and channel plans built around how your business actually grows.",
    href: "/services#growth-strategy",
  },
  {
    name: "Campaigns",
    description:
      "Paid and organic campaigns planned, launched and optimised around real conversion goals.",
    href: "/services#campaigns",
  },
  {
    name: "Creative Production",
    description:
      "Ads, content and brand assets made to stop the scroll and carry the message through.",
    href: "/services#creative-production",
  },
  {
    name: "Revenue Operations",
    description:
      "Lead capture, routing and follow-up systems so every enquiry has a next step.",
    href: "/services#revenue-operations",
  },
  {
    name: "Landing Pages",
    description:
      "Focused pages built to turn attention into enquiries, bookings and sales.",
    href: "/services#landing-pages",
  },
  {
    name: "White-label Production",
    description:
      "Reliable creative and delivery capacity for agencies, behind your brand.",
    href: "/services#white-label-production",
  },
];

const routes = [
  {
    label: "For Businesses",
    title: "Growth + Revenue Operations",
    description:
      "For teams that need campaigns, creative and the systems behind them to work as one. We connect marketing to the way enquiries are handled and closed.",
    href: "/routes#businesses",
  },
  {
    label: "For Agencies",
    title: "Production partnerships",
    description:
      "Extra hands without the hiring risk. We plug in as a white-label production partner with clear scopes, fast turnaround and QA built in. Paid pilot to start.",
    href: "/routes#agencies",
  },
  {
    label: "For Brands",
    title: "Creative & branding",
    description:
      "For brands that need a sharper identity and creative that shows up consistently across every touchpoint, from launch to campaign.",
    href: "/routes#brands",
  },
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
        <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:pt-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute left-1/2 top-[-8rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-coral/[0.06] blur-3xl" />
            <div className="absolute bottom-0 left-[8%] h-52 w-52 rounded-full bg-teal/[0.05] blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-[1240px]">
            <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
              <FloatingAsset src="/assets/3d/char-0.jpg" className="left-0 top-8 w-[150px] -rotate-[8deg]" priority />
              <FloatingAsset src="/assets/3d/char-1.jpg" className="right-2 top-0 w-[145px] rotate-[7deg]" priority />
              <FloatingAsset src="/assets/3d/char-4.jpg" className="bottom-6 left-[4%] w-[130px] rotate-[5deg]" />
              <FloatingAsset src="/assets/3d/char-6.jpg" className="bottom-0 right-[4%] w-[140px] -rotate-[6deg]" />
            </div>

            <div className="relative z-10 mx-auto max-w-[860px] text-center">
              <p className="mb-7 inline-flex items-center gap-2.5 font-display text-[12px] font-700 uppercase tracking-[0.2em] text-coral sm:text-[13px]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Think it. Make it visible.
              </p>

              <h1 className="font-display text-[clamp(2.75rem,8vw,5.6rem)] font-800 leading-[0.93] tracking-[-0.055em] text-ink text-balance">
                Make growth work <span className="text-coral">beyond</span> the campaign.
              </h1>

              <p className="mx-auto mt-8 max-w-[700px] text-[17px] leading-[1.75] text-muted sm:text-[20px]">
                Campaigns, creative and the systems that turn enquiries into sales — run by one
                accountable partner.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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

            <div className="mx-auto mt-14 grid max-w-[560px] grid-cols-4 gap-3 lg:hidden" aria-hidden="true">
              {(["char-0.jpg", "char-1.jpg", "char-4.jpg", "char-6.jpg"] as const).map((img, i) => (
                <div
                  key={img}
                  className={`overflow-hidden rounded-xl border border-line bg-white shadow-[0_8px_24px_rgba(14,15,20,0.06)] ${i % 2 === 0 ? "-rotate-3" : "rotate-3"}`}
                >
                  <Image src={`/assets/3d/${img}`} alt="" width={240} height={240} className="h-auto w-full" />
                </div>
              ))}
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
                <p className="mt-6 max-w-[620px] text-[17px] leading-[1.75] text-muted">
                  Six capabilities that work together, so the work that brings people in is connected
                  to what happens next.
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
                    <span className="font-display text-[12px] font-700 tracking-[0.08em] text-coral">
                      0{index + 1}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-[14px] text-muted transition-colors group-hover:border-coral/30 group-hover:text-coral" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <h3 className="font-display text-[1.35rem] font-700 leading-[1.1] tracking-[-0.03em] text-ink">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">{service.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PICK YOUR ROUTE (dark) */}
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
              <p className="mt-6 max-w-[620px] text-[17px] leading-[1.75] text-[#b8b8b3]">
                Different starting points, same standard: clear scope, accountable delivery, and work
                that connects.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {routes.map((route) => (
                <Link
                  key={route.title}
                  href={route.href}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-coral/40 hover:bg-white/[0.07] sm:p-8"
                >
                  <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-coral">
                    {route.label}
                  </p>
                  <h3 className="mt-5 font-display text-[1.7rem] font-700 leading-[1.1] tracking-[-0.035em] text-paper sm:text-[1.9rem]">
                    {route.title}
                  </h3>
                  <p className="mt-5 flex-1 text-[15px] leading-[1.75] text-[#c9c9c4]">
                    {route.description}
                  </p>
                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="text-[13px] text-[#9f9f9a]">
                      {route.label === "For Agencies" ? "Paid pilot to start" : "See the route"}
                    </span>
                    <span className="text-coral transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT TEASER */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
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
              <p className="mt-7 max-w-[560px] text-[17px] leading-[1.8] text-muted">
                444.Scaled connects the work that gets attention with the systems that turn that
                attention into sales. One team plans, makes and runs it — so nothing gets lost
                between the campaign and the follow-up.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
              >
                More about us <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
              <div className="rounded-2xl border border-line bg-mist p-7 sm:p-8">
                <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">
                  How we work
                </p>
                <ul className="mt-6 space-y-4">
                  {checklist.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.7] text-ink">
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_14px_40px_rgba(14,15,20,0.08)] sm:mx-0">
                <Image
                  src="/assets/3d/char-2.jpg"
                  alt="3D visual character"
                  width={440}
                  height={440}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT / CTA */}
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
              <p className="mt-6 max-w-[480px] text-[17px] leading-[1.8] text-muted">
                Tell us what you’re trying to grow. We’ll come back with a clear next step.
              </p>

              <div className="mt-10 space-y-5">
                <ContactDetail label="Email" value="hello@444scaled.com" href="mailto:hello@444scaled.com" />
                <ContactDetail label="Phone" value="[MY NUMBER]" href="tel:+254700000000" />
                <ContactDetail label="Location" value="Nairobi, Kenya · Worldwide" />
              </div>

              <p className="mt-10 text-[13px] leading-[1.7] text-muted">
                Prefer email? Write to us directly and include what you’re building and which route fits best.
              </p>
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

function FloatingAsset({
  src,
  className,
  priority,
}: {
  src: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`absolute overflow-hidden rounded-2xl border border-line bg-white shadow-[0_14px_40px_rgba(14,15,20,0.08)] ${className}`}>
      <Image src={src} alt="" width={300} height={300} className="h-auto w-full" priority={priority} />
    </div>
  );
}

function ContactDetail({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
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
