"use client";

import Link from "next/link";
import { useState } from "react";

const routes = [
  {
    id: "businesses",
    label: "For Businesses",
    title: "Growth + Revenue Operations",
    description:
      "You’re getting attention. We make sure it turns into tracked enquiries and real sales.",
    points: ["Campaigns that bring the right leads", "CRM, routing and follow-up", "Clear reporting on what converts"],
    href: "/routes#businesses",
  },
  {
    id: "agencies",
    label: "For Agencies",
    title: "Production partnerships",
    description:
      "Extra delivery power behind your brand. Clean handovers. No drama.",
    points: ["White-label creative and production", "Named contact + QA", "Start with a paid pilot"],
    href: "/routes#agencies",
  },
  {
    id: "brands",
    label: "For Brands",
    title: "Creative & branding",
    description:
      "A sharper look, a clearer voice, and creative that actually lands.",
    points: ["Brand direction and identity", "Campaign creative", "Consistency across every touchpoint"],
    href: "/routes#brands",
  },
] as const;

export function RoutePicker() {
  const [active, setActive] = useState<(typeof routes)[number]["id"]>("businesses");
  const current = routes.find((r) => r.id === active) ?? routes[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {routes.map((route) => {
          const isActive = route.id === active;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => setActive(route.id)}
              className={`min-w-[220px] rounded-2xl border px-5 py-4 text-left transition-all duration-200 lg:min-w-0 ${
                isActive
                  ? "border-coral/50 bg-white/[0.08] text-paper"
                  : "border-white/10 bg-transparent text-[#b8b8b3] hover:border-white/25 hover:text-paper"
              }`}
              aria-pressed={isActive}
            >
              <p className={`font-display text-[11px] font-700 uppercase tracking-[0.16em] ${isActive ? "text-coral" : "text-[#8f8f8a]"}`}>
                {route.label}
              </p>
              <p className="mt-2 font-display text-[1.05rem] font-700 leading-[1.2] tracking-[-0.02em]">
                {route.title}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-8 lg:p-10">
        <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-coral">{current.label}</p>
        <h3 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] font-800 leading-[1.02] tracking-[-0.04em] text-paper">
          {current.title}
        </h3>
        <p className="mt-5 max-w-[620px] text-[16px] leading-[1.8] text-[#c9c9c4]">{current.description}</p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {current.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#d8d8d3]">
              <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/contact?route=${encodeURIComponent(current.label)}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6247]"
          >
            Book a consultation <span aria-hidden="true">↗</span>
          </Link>
          <Link
            href={current.href}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[14px] font-medium text-paper transition-colors hover:border-white/45 hover:bg-white/[0.04]"
          >
            See this route <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
