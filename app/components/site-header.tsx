"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/routes", label: "Routes" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-[1.05rem] font-700 tracking-[-0.04em] text-ink"
          aria-label="444.Scaled home"
          onClick={() => setOpen(false)}
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-coral" aria-hidden="true" />
          444.Scaled
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium tracking-[0.01em] transition-colors hover:text-ink ${
                  active ? "text-ink" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
          >
            Book a consultation
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-4" aria-hidden="true">
            <span className={`absolute left-0 top-0 block h-px w-4 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[6px] block h-px w-4 bg-current transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 top-[12px] block h-px w-4 bg-current transition-transform ${open ? "translate-y-[-6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div id="mobile-nav" className={`border-t border-line bg-paper px-5 pb-6 pt-4 md:hidden ${open ? "block" : "hidden"}`}>
        <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium ${active ? "text-coral" : "text-ink"}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-paper"
            onClick={() => setOpen(false)}
          >
            Book a consultation <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
