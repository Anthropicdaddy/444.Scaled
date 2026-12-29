import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { ContactForm } from "../components/contact-form";

export const metadata: Metadata = {
  title: "Contact — 444.Scaled",
  description: "Book a consultation with 444.Scaled. Tell us what you're trying to grow.",
};

function normalizeRoute(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "";
  const v = raw.toLowerCase();
  if (v.includes("business")) return "For Businesses — Growth + Revenue Operations";
  if (v.includes("agenc")) return "For Agencies — Production partnerships";
  if (v.includes("brand")) return "For Brands — Creative & branding";
  if (v === "not sure yet") return "Not sure yet";
  return "";
}

async function ContactFormSlot({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const name = Array.isArray(params.name) ? params.name[0] : params.name;
  return <ContactForm initialRoute={normalizeRoute(params.route)} initialName={name?.slice(0, 100) || ""} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                Contact
              </p>
              <h1 className="max-w-[760px] font-display text-[clamp(2.4rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-ink text-balance">
                Book a consultation.
              </h1>
              <p className="mt-7 max-w-[480px] text-[18px] leading-[1.8] text-muted">
                Tell us what you’re trying to grow. We’ll come back with a clear next step.
              </p>

              <div className="mt-10 space-y-6">
                <ContactDetail label="Email" value="hello@444scaled.com" href="mailto:hello@444scaled.com" />
                <ContactDetail label="WhatsApp" value="0185929390" href="https://wa.me/254185929390" note="Message us directly" />
                <ContactDetail label="Location" value="Nairobi, Kenya · Worldwide" />
              </div>

              <div className="mt-12 rounded-2xl border border-line bg-mist p-6">
                <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">Good to include</p>
                <ul className="mt-4 space-y-3 text-[15px] leading-[1.7] text-ink">
                  <li className="flex items-start gap-3"><span>What you’re selling</span></li>
                  <li className="flex items-start gap-3"><span>Where growth is stuck</span></li>
                  <li className="flex items-start gap-3"><span>The route that feels closest</span></li>
                </ul>
                <p className="mt-5 border-t border-line pt-5 text-[14px] leading-[1.7] text-muted">
                  Rather answer a few quick questions first?{" "}
                  <Link href="/quiz" className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40">
                    Take the 2-minute quiz
                  </Link>
                </p>
              </div>
            </div>

            <div>
              <Suspense fallback={<div className="rounded-2xl border border-line bg-white p-8 text-sm text-muted">Loading form…</div>}>
                <ContactFormSlot searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function ContactDetail({ label, value, href, note }: { label: string; value: string; href?: string; note?: string }) {
  const external = !!href?.startsWith("http");
  return (
    <div>
      <p className="font-display text-[11px] font-700 uppercase tracking-[0.16em] text-muted">{label}</p>
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="mt-1.5 inline-block text-[16px] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1.5 text-[16px] text-ink">{value}</p>
      )}
      {note ? <p className="mt-1 text-[12px] text-muted">{note}</p> : null}
    </div>
  );
}
