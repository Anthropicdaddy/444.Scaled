"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

type FieldErrors = Partial<Record<"name" | "email" | "route" | "message", string>>;

const routes = [
  "For Businesses — Growth + Revenue Operations",
  "For Agencies — Production partnerships",
  "For Brands — Creative & branding",
  "Not sure yet",
];

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setServerMessage("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      route: (form.elements.namedItem("route") as HTMLSelectElement).value.trim(),
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim(),
    };

    const nextErrors: FieldErrors = {};
    if (data.name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) nextErrors.email = "Enter a valid email address.";
    if (!data.route) nextErrors.route = "Please select a route.";
    if (data.message.length < 10) nextErrors.message = "Please add a bit more detail (at least 10 characters).";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setState("error");
      setServerMessage("Please fix the highlighted fields.");
      return;
    }

    setState("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !payload?.ok) {
        setState("error");
        setServerMessage(payload?.error || "Something went wrong. Please try again or email us directly.");
        return;
      }
      form.reset();
      setState("success");
      setServerMessage("Thanks — your message was sent. We’ll get back to you soon.");
    } catch {
      setState("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-6 sm:p-8" noValidate>
      <div className="grid gap-5">
        <Field label="Name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={inputClass(!!errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClass(!!errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
        </Field>

        <Field label="Route" htmlFor="route" error={errors.route}>
          <div className="relative">
            <select
              id="route"
              name="route"
              defaultValue=""
              className={`${inputClass(!!errors.route)} appearance-none pr-10`}
              aria-invalid={!!errors.route}
              aria-describedby={errors.route ? "route-error" : undefined}
              required
            >
              <option value="" disabled>
                Select a route
              </option>
              {routes.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true">
              ▾
            </span>
          </div>
        </Field>

        <Field label="What are you trying to grow?" htmlFor="message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us about your business, what you're building, or where things are getting stuck."
            className={`${inputClass(!!errors.message)} min-h-[140px] resize-y`}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            required
          />
        </Field>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={state === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2a2b31] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {state === "submitting" ? "Sending..." : "Send enquiry"}
            {state !== "submitting" && <span aria-hidden="true">↗</span>}
          </button>
          <p className="text-[12px] leading-relaxed text-muted">
            We’ll reply by email. No mailing lists.
          </p>
        </div>

        <div aria-live="polite" className="min-h-[1.25rem]">
          {serverMessage && (
            <p
              className={`text-sm leading-relaxed ${
                state === "success" ? "text-teal" : "text-coral"
              }`}
            >
              {serverMessage}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-[12px] text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9a9a96] focus:border-ink/40 focus:bg-white ${
    hasError ? "border-coral/60 bg-[#fff8f7]" : "border-line"
  }`;
}
