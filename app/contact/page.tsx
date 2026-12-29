"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<
    | {
        businessType: string;
        adSpend: string;
        blocker: string;
        goal: string;
      }
      | null
  >(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    const businessType = target.elements.namedItem("businessType") as HTMLSelectElement;
    const adSpend = target.elements.namedItem("adSpend") as HTMLSelectElement;
    const blocker = target.elements.namedItem("blocker") as HTMLSelectElement;
    const goal = target.elements.namedItem("goal") as HTMLSelectElement;

    setAnswers({
      businessType: businessType.value,
      adSpend: adSpend.value,
      blocker: blocker.value,
      goal: goal.value,
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main className="px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-[860px]">
          {submitted ? (
            <div>
              <p className="mb-5 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
                Thank you
              </p>
              <h1 className="font-display text-[clamp(2.4rem,6.5vw,4.5rem)] font-800 leading-[0.96] tracking-[-0.05em] text-ink text-balance">
                Insights for your business
              </h1>
              <p className="mt-6 max-w-[640px] text-[17px] leading-[1.75] text-muted">
                Based on what you shared, here is where we&apos;d start to help you get more from your ad spend:
              </p>

              <div className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-9">
                <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">
                  Tailored guidance
                </p>
                <h2 className="mt-4 font-display text-[26px] font-700 leading-[1.15] tracking-[-0.03em] text-ink sm:text-[32px]">
                  Based on your answers
                </h2>
                <p className="mt-3 max-w-[640px] text-[16px] leading-[1.75] text-muted">
                  Based on your answers, Here is a simple starting point:
                </p>
                <ul className="mt-4 space-y-3 text-[15px] leading-[1.7] text-ink">
                  <li>
                    <strong>Review your ad targeting:</strong> Ensure your ads are reaching the right audience for your business type.
                  </li>
                  <li>
                    <strong>Strengthen your follow-up:</strong> A quick, consistent response to enquiries can double your conversion rate.
                  </li>
                  <li>
                    <strong>Test one change:</strong> Try improving your landing page&apos;s headline or offer before spending more.
                  </li>
                </ul>
              </div>

              <dl className="mt-7 grid gap-5 border-t border-line pt-6 row-span-2">
                <div>
                  <dt className="font-display text-[11px] font-700 uppercase tracking-[0.14em] text-muted">Business type</dt>
                  <dd className="mt-1.5 text-[15px] text-ink">{answers?.businessType}</dd>
                </div>
                <div>
                  <dt className="font-display text-[11px] font-700 uppercase tracking-[0.14em] text-muted">Monthly ad spend</dt>
                  <dd className="mt-1.5 text-[15px] text-ink">{answers?.adSpend}</dd>
                </div>
                <div>
                  <dt className="font-display text-[11px] font-700 uppercase tracking-[0.14em] text-muted">Main challenge</dt>
                  <dd className="mt-1.5 text-[15px] text-ink">{answers?.blocker}</dd>
                </div>
                <div>
                  <dt className="font-display text-[11px] font-700 uppercase tracking-[0.14em] text-muted">Main goal</dt>
                  <dd className="mt-1.5 text-[15px] text-ink">{answers?.goal}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/quiz"
                  className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
                >
                  Get full tailored insights from the 2-minute quiz
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral"
                >
                  Back to home
                </Link>
              </div>
            </div>
          ) : (
            <form
              className="space-y-4 rounded-2xl border border-line bg-white p-6 sm:p-8"
              onSubmit={handleSubmit}
            >
              <div>
                <select
                  name="businessType"
                  className="w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9a9a96] focus:border-ink/40 focus:bg-white"
                  required
                >
                  <option value="" disabled>
                    Select your business type
                  </option>
                  <option value="Brand or consumer product">Brand or consumer product</option>
                  <option value="Agency">Agency</option>
                  <option value="Restaurant or hospitality">Restaurant or hospitality</option>
                  <option value="Real estate or property">Real estate or property</option>
                  <option value="Service business">Service business</option>
                  <option value="E-commerce or retail">E-commerce or retail</option>
                  <option value="Education or training">Education or training</option>
                  <option value="Something else">Something else</option>
                </select>
              </div>

              <div>
                <select
                  name="adSpend"
                  className="w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9a9a96] focus:border-ink/40 focus:bg-white"
                  required
                >
                  <option value="" disabled>
                    Select monthly ad spend (KSh)
                  </option>
                  <option value="5,000 – 20,000">5,000 – 20,000</option>
                  <option value="20,000 – 50,000">20,000 – 50,000</option>
                  <option value="50,000 – 150,000">50,000 – 150,000</option>
                  <option value="150,000 – 500,000">150,000 – 500,000</option>
                  <option value="500,000+">500,000+</option>
                  <option value="Not sure">Not sure</option>
                </select>
              </div>

              <div>
                <select
                  name="blocker"
                  className="w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9a9a96] focus:border-ink/40 focus:bg-white"
                  required
                >
                  <option value="" disabled>
                    What&apos;s getting in the way?
                  </option>
                  <option value="Getting clicks, but not enough enquiries or sales">
                    Getting clicks, but not enough enquiries or sales
                  </option>
                  <option value="Enquiries come in, but follow-up is slow or inconsistent">
                    Enquiries come in, but follow-up is slow or inconsistent
                  </option>
                  <option value="Can&apos;t tell which ads are actually making money">
                    Can&apos;t tell which ads are actually making money
                  </option>
                  <option value="Creative is getting stale or ads are getting expensive">
                    Creative is getting stale or ads are getting expensive
                  </option>
                  <option value="Not enough leads to keep the team busy">
                    Not enough leads to keep the team busy
                  </option>
                  <option value="Not sure where the problem is">
                    Not sure where the problem is
                  </option>
                </select>
              </div>

              <div>
                <select
                  name="goal"
                  className="w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9a9a96] focus:border-ink/40 focus:bg-white"
                  required
                >
                  <option value="" disabled>
                    Main goal with ads
                  </option>
                  <option value="More qualified leads">More qualified leads</option>
                  <option value="More direct sales or bookings">More direct sales or bookings</option>
                  <option value="Better return on the budget we already spend">Better return on the budget we already spend</option>
                  <option value="A consistent pipeline every month">A consistent pipeline every month</option>
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                Get my tailored insights
              </button>
            </form>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}