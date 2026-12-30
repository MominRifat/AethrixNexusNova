"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { subscribeContactPrefill } from "@/lib/contact-prefill";
import { BUDGET_BANDS } from "@/lib/estimator-config";

const EMPTY = { name: "", email: "", company: "", scope: "", budget: BUDGET_BANDS[0].id, honeypot: "" };
type Values = typeof EMPTY;
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your name.";
  if (v.company.trim().length < 2) errors.company = "Enter your business name. If you don't have one yet, write “Personal”.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (v.scope.trim().length < 10) errors.scope = "Tell us a little more, at least 10 characters.";
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 font-medium text-danger">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(
    () =>
      subscribeContactPrefill((data) =>
        setValues((v) => ({ ...v, scope: data.scopeText.slice(0, 2000), budget: data.budgetBand ?? v.budget }))
      ),
    []
  );

  const bind = (key: keyof Values) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (["name", "company", "email", "scope"] as const).find((key) => found[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          scope: values.scope.trim(),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Your message wasn't sent. Try again, or email us directly.");
      }
      setStatus("sent");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Your message wasn't sent. Try again, or email us directly.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex animate-rise flex-col items-start justify-center rounded-[28px] bg-paper text-ink p-8 sm:p-12">
        <CheckCircle2 size={48} className="text-ok" aria-hidden="true" />
        <h3 className="mt-5 text-[2rem]">Message sent</h3>
        <p className="mt-3 text-ink-2">
          Thank you, {values.name.trim()}. We will reply to <strong className="text-ink">{values.email.trim()}</strong>{" "}
          within 24 hours.
        </p>
        <Button
          variant="soft"
          className="mt-8"
          onClick={() => {
            setValues(EMPTY);
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="self-start rounded-[28px] bg-paper p-6 text-ink sm:p-10">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-honeypot">Leave this empty</label>
        <input {...bind("honeypot")} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block font-semibold">
            Your name
          </label>
          <input {...bind("name")} type="text" autoComplete="name" className="field" />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="contact-company" className="mb-1.5 block font-semibold">
            Business name
          </label>
          <input {...bind("company")} type="text" autoComplete="organization" className="field" />
          <FieldError id="company-error" message={errors.company} />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block font-semibold">
            Email
          </label>
          <input {...bind("email")} type="email" autoComplete="email" className="field" />
          <FieldError id="email-error" message={errors.email} />
        </div>
        <div>
          <label htmlFor="contact-budget" className="mb-1.5 block font-semibold">
            Budget
          </label>
          <select {...bind("budget")} className="field">
            {BUDGET_BANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.range}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-scope" className="mb-1.5 block font-semibold">
            What do you need?
          </label>
          <textarea {...bind("scope")} rows={7} maxLength={2000} className="field resize-y" />
          <FieldError id="scope-error" message={errors.scope} />
        </div>
      </div>

      {serverError && (
        <p role="alert" className="mt-5 font-medium text-danger">
          {serverError}
        </p>
      )}
      <Button type="submit" disabled={status === "sending"} className="mt-6 w-full">
        <Send size={18} aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
