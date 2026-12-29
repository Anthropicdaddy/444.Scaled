"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  buildTailoredDirection,
  formatAnswer,
  questions,
  type Answers,
  type Question,
  type TailoredDirection,
} from "../lib/quiz";

type Phase = "intro" | "questions" | "done";

const steps = [...questions, null]; // final step is contact details

export function Quiz() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [businessName, setBusinessName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [direction, setDirection] = useState<TailoredDirection | null>(null);
  const advancing = useRef(false);

  const question = questions[step];
  const progress = ((step + 1) / steps.length) * 100;

  function choose(q: Question, value: string) {
    if (q.multi) {
      setAnswers((prev) => {
        const current = Array.isArray(prev[q.key]) ? (prev[q.key] as string[]) : [];
        const exclusive = "Someone else runs them / not sure";
        let next: string[];
        if (value === exclusive) {
          next = current.includes(value) ? [] : [value];
        } else {
          const withoutExclusive = current.filter((item) => item !== exclusive);
          next = withoutExclusive.includes(value)
            ? withoutExclusive.filter((item) => item !== value)
            : [...withoutExclusive, value];
        }
        return { ...prev, [q.key]: next };
      });
      return;
    }

    if (advancing.current) return;
    advancing.current = true;
    setAnswers((prev) => ({ ...prev, [q.key]: value }));
    window.setTimeout(() => {
      setStep((s) => s + 1);
      advancing.current = false;
    }, 160);
  }

  function back() {
    if (step === 0) {
      setPhase("intro");
    } else {
      setStep((s) => s - 1);
      setErrors({});
      setSubmitError("");
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (firstName.trim().length < 2) nextErrors.firstName = "Please enter your first name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!consent) nextErrors.consent = "Please check the box to continue.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          firstName: firstName.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          consent,
          company,
        }),
      });
      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        direction?: TailoredDirection;
      } | null;
      if (!res.ok || !payload?.ok) {
        setSubmitError(payload?.error || "Something went wrong. Please try again or email hello@444scaled.com.");
        return;
      }
      if (payload.direction) setDirection(payload.direction);
      setPhase("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-[860px]">
        <p className="mb-5 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
          Get to know you better
        </p>
        <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] font-800 leading-[0.94] tracking-[-0.05em] text-ink text-balance">
          Take the 2-Minute Quiz
        </h1>
        <p className="mt-6 max-w-[640px] text-[18px] leading-[1.75] text-muted sm:text-[20px]">
          We work with businesses already running ads. Tell us what you&apos;re spending and what&apos;s getting in the way, and we&apos;ll tailor how to get more from it.
        </p>

        <div className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-9">
          <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">
            How the 2-minute quiz works
          </p>
          <ol className="mt-6 grid gap-5">
            {[
              "Tell us about your business.",
              "Tell us how your ads are doing.",
              "Get tailored feedback on how to maximise your ad spend.",
            ].map((text, index) => (
              <li key={text} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-display text-[13px] font-700 text-ink">
                  {index + 1}
                </span>
                <span className="pt-1 text-[16px] leading-[1.65] text-ink">{text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setPhase("questions")}
            className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
          >
            Start the quiz
          </button>
          <p className="text-[13px] text-muted">No charge. No commitment. Just a better fit.</p>
        </div>
      </div>
    );
  }

  if (phase === "done") {
    const result = direction || buildTailoredDirection(answers as Answers);

    return (
      <div className="mx-auto max-w-[860px]">
        <p className="mb-5 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
          Your tailored direction
        </p>
        <h1 className="font-display text-[clamp(2.4rem,6.5vw,4.5rem)] font-800 leading-[0.96] tracking-[-0.05em] text-ink text-balance">
          {result.headline}
        </h1>
        <p className="mt-6 max-w-[640px] text-[17px] leading-[1.75] text-muted">
          We&apos;ve sent your answers to 444.Scaled. We&apos;ll use them to tailor the experience for{" "}
          <span className="text-ink">{businessName.trim() || "your business"}</span> and get in touch at{" "}
          <span className="text-ink">{email.trim()}</span>.
        </p>

        <div className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-9">
          <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">
            Based on your answers
          </p>
          <h2 className="mt-4 font-display text-[26px] font-700 leading-[1.15] tracking-[-0.03em] text-ink sm:text-[32px]">
            {result.focusTitle}
          </h2>
          <p className="mt-3 max-w-[640px] text-[16px] leading-[1.75] text-muted">{result.focusBody}</p>

          {result.actions.length > 0 && (
            <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[15px] leading-[1.7] text-ink">
              {result.actions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          <dl className="mt-7 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
            <SummaryItem label="Business" value={answers.businessType || ""} />
            <SummaryItem label="Monthly ad spend" value={formatAnswer(answers.adSpend || "")} />
            <SummaryItem label="Running ads on" value={formatAnswer(answers.channels || [])} />
            <SummaryItem label="What's in the way" value={answers.blocker || ""} />
            <SummaryItem label="After an enquiry" value={answers.followUp || ""} />
            <SummaryItem label="Main goal" value={answers.goal || ""} />
            <SummaryItem label="Website" value={answers.website || ""} />
          </dl>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href={`/contact?name=${encodeURIComponent(firstName.trim())}`}
            className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31]"
          >
            Book a consultation
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-2 py-3 text-[14px] font-medium text-ink transition-colors hover:text-coral"
          >
            Back to home
          </Link>
          <a
            href="https://wa.me/254185929390"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral/40"
          >
            WhatsApp 0185929390
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[760px]">
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-[12px] font-700 uppercase tracking-[0.16em] text-muted">
          Step {step + 1} of {steps.length}
        </p>
        <button
          type="button"
          onClick={back}
          className="text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          Back
        </button>
      </div>
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-coral transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {question ? (
        <div className="mt-12">
          {question.eyebrow && (
            <p className="mb-4 font-display text-[12px] font-700 uppercase tracking-[0.18em] text-coral">
              {question.eyebrow}
            </p>
          )}
          <h1 className="font-display text-[clamp(1.9rem,5vw,3.25rem)] font-800 leading-[1.04] tracking-[-0.045em] text-ink text-balance">
            {question.title}
          </h1>
          {question.note && <p className="mt-4 text-[15px] leading-[1.7] text-muted">{question.note}</p>}

          <div className="mt-9 grid gap-3">
            {question.options.map((option) => {
              const selected = Array.isArray(answers[question.key])
                ? (answers[question.key] as string[]).includes(option.value)
                : answers[question.key] === option.value;
              return (
                <button
                  key={option.letter}
                  type="button"
                  onClick={() => choose(question, option.value)}
                  aria-pressed={selected}
                  className={`group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    selected
                      ? "border-coral bg-[#fff4f1]"
                      : "border-line bg-white hover:border-ink/30"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-[13px] font-700 transition-colors ${
                      selected ? "border-coral bg-coral text-white" : "border-line text-muted group-hover:border-ink/30 group-hover:text-ink"
                    }`}
                  >
                    {option.letter}
                  </span>
                  <span className="text-[16px] font-medium leading-[1.5] text-ink">{option.value}</span>
                </button>
              );
            })}
          </div>

          {question.multi && (
            <button
              type="button"
              disabled={!Array.isArray(answers[question.key]) || (answers[question.key] as string[]).length === 0}
              onClick={() => setStep((s) => s + 1)}
              className="mt-7 inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              Continue
            </button>
          )}
        </div>
      ) : (
        <div className="mt-12">
          <h1 className="font-display text-[clamp(1.9rem,5vw,3.25rem)] font-800 leading-[1.04] tracking-[-0.045em] text-ink text-balance">
            Where should we send your tailored recommendations?
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-muted">We&apos;ll send them here.</p>

          <form onSubmit={onSubmit} noValidate className="mt-9 rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>

            <div className="grid gap-5">
              <QuizField label="Business name" htmlFor="quiz-business">
                <input
                  id="quiz-business"
                  type="text"
                  autoComplete="organization"
                  placeholder="Your business name"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className={inputClass(false)}
                />
              </QuizField>

              <QuizField label="First name" htmlFor="quiz-first-name" error={errors.firstName}>
                <input
                  id="quiz-first-name"
                  type="text"
                  autoComplete="given-name"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={inputClass(!!errors.firstName)}
                  aria-invalid={!!errors.firstName}
                  required
                />
              </QuizField>

              <QuizField label="Email" htmlFor="quiz-email" error={errors.email}>
                <input
                  id="quiz-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass(!!errors.email)}
                  aria-invalid={!!errors.email}
                  required
                />
              </QuizField>

              <QuizField label="Phone / WhatsApp" htmlFor="quiz-phone">
                <input
                  id="quiz-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+254 7XX XXX XXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass(false)}
                />
              </QuizField>

              <div className="grid gap-2 pt-1">
                <label className="flex items-start gap-3 text-[13px] leading-[1.65] text-muted">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#0E0F14]"
                    required
                  />
                  <span>
                    Check this box so 444.Scaled can contact me at the email or phone number I entered about my answers
                    and how to get more from my ad spend. Check this box to continue.
                  </span>
                </label>
                {errors.consent && <p id="quiz-consent-error" className="text-[12px] text-coral">{errors.consent}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {submitting ? "Sending..." : "See my tailored approach"}
              </button>

              <div aria-live="polite" className="min-h-[1.25rem]">
                {submitError && <p className="text-[14px] leading-relaxed text-coral">{submitError}</p>}
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function QuizField({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">{label}</label>
      {children}
      {error && <p id={`${htmlFor}-error`} className="text-[12px] text-coral">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9a9a96] focus:border-ink/40 focus:bg-white ${hasError ? "border-coral/60 bg-[#fff8f7]" : "border-line"}`;
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-display text-[11px] font-700 uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="mt-1.5 text-[15px] text-ink">{value}</dd>
    </div>
  );
}
