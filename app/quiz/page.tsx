import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { Quiz } from "../components/quiz";

export const metadata: Metadata = {
  title: "Take the 2-Minute Quiz — 444.Scaled",
  description:
    "Get to know 444.Scaled better. Answer a few questions so we can tailor a lead-generation approach for your business.",
};

export default function QuizPage() {
  return (
    <div className="min-h-full bg-paper text-ink">
      <SiteHeader />
      <main className="px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <Quiz />
      </main>
      <SiteFooter />
    </div>
  );
}
