import Link from "next/link";

const serviceLinks = [
  { href: "/services#growth-strategy", label: "Growth Strategy" },
  { href: "/services#campaigns", label: "Campaigns" },
  { href: "/services#creative-production", label: "Creative Production" },
  { href: "/services#revenue-operations", label: "Revenue Operations" },
  { href: "/services#landing-pages", label: "Landing Pages" },
  { href: "/services#white-label-production", label: "White-label Production" },
];

const companyLinks = [
  { href: "/routes", label: "Routes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 pb-8 pt-16 text-paper sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.1fr_0.9fr_0.55fr_0.55fr] lg:gap-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-[1.2rem] font-700 tracking-[-0.04em] text-paper"
            >
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-coral" aria-hidden="true" />
              444.Scaled
            </Link>
            <p className="mt-5 max-w-[340px] text-[15px] leading-[1.75] text-[#b8b8b3]">
              Campaigns, creative and the systems that turn enquiries into sales.
            </p>
            <a
              href="mailto:hello@444scaled.com"
              className="mt-6 inline-flex items-center gap-2 text-[14px] text-paper/90 underline decoration-white/20 underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
            >
              hello@444scaled.com
            </a>
          </div>

          <div>
            <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-[#8f8f8a]">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#cfcfca] transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-[#8f8f8a]">
              Company
            </p>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#cfcfca] transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-[#8f8f8a]">
              Location
            </p>
            <p className="mt-5 text-[14px] leading-[1.8] text-[#cfcfca]">
              Nairobi, Kenya
              <br />
              <span className="text-[#9a9a95]">Worldwide</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[13px] text-[#8f8f8a] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 444.Scaled. All rights reserved.</p>
          <p>One accountable partner.</p>
        </div>
      </div>
    </footer>
  );
}
