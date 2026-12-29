import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { Quiz } from "../components/quiz";

export const metadata: Metadata = {
  title: "Take the 2-Minute Quiz — 444.Scaled",
  description:
    "Already running ads? Tell us about your business and what's holding you back, and get tailored feedback on how to maximise your ad spend.",
};

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main className="flex flex-col min-w-0 px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <Quiz />
        <div className="mt-auto" />
      </main>
      <SiteFooter />
    </div>
  );
}
