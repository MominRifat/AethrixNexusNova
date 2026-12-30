"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { subscribeContactPrefill } from "@/lib/contact-prefill";
import { BUDGET_BANDS } from "@/lib/estimator-config";
import { NeedTiles } from "./NeedTiles";

const BUDGETS = [{ value: "", label: "Not sure yet" }, ...BUDGET_BANDS.map((b) => ({ value: b.id, label: b.range }))];

/** The server takes 2000 characters; the rest is kept for the chosen needs. */
const MAX_SCOPE = 1800;

const EMPTY = { name: "", email: "", phone: "", scope: "", budget: "", honeypot: "" };
type Values = typeof EMPTY;
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your name.";
  if (v.phone.trim() && !/^\+?[\d\s-]{10,18}$/.test(v.phone.trim())) errors.phone = "Enter a number like 01XXXXXXXXX, or leave it empty.";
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
  const [needs, setNeeds] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(
    () =>
      subscribeContactPrefill((data) =>
        setValues((v) => ({ ...v, scope: data.scopeText.slice(0, MAX_SCOPE), budget: data.budgetBand ?? v.budget }))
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
    const firstInvalid = (["name", "phone", "email", "scope"] as const).find((key) => found[key]);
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
          name: values.name.trim(),
          email: values.email.trim(),
          scope: [needs.length && `Needs: ${needs.join(", ")}`, values.phone.trim() && `Phone: ${values.phone.trim()}`, values.scope.trim()].filter(Boolean).join("\n"),
          budget: BUDGETS.find((b) => b.value === values.budget && b.value)?.label,
          honeypot: values.honeypot,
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
      <div role="status" className="animate-rise self-center overflow-hidden rounded-[26px] bg-paper text-ink">
        <div className="relative h-[220px] sm:h-[300px]">
          <Image src="/showcase/contact-tall.webp" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[50%_70%]" />
        </div>
        <div className="p-7 sm:p-10">
        <h3 className="text-[2rem]">Message sent</h3>
        <p className="mt-3 text-ink-2">
          Thank you, {values.name.trim()}. We will reply to <strong className="text-ink">{values.email.trim()}</strong>{" "}
          within 24 hours.
        </p>
        <Button
          variant="soft"
          className="mt-8"
          onClick={() => {
            setValues(EMPTY);
            setNeeds([]);
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col justify-center rounded-[22px] bg-paper px-4 pb-5 pt-6 text-ink sm:px-7 sm:py-8 lg:px-10">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-honeypot">Leave this empty</label>
        <input {...bind("honeypot")} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <NeedTiles selected={needs} onToggle={(n) => setNeeds((all) => (all.includes(n) ? all.filter((x) => x !== n) : [...all, n]))} />
      <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block font-semibold">
            Your name
          </label>
          <input {...bind("name")} type="text" autoComplete="name" maxLength={100} className="field" />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block font-semibold">
            Phone or WhatsApp <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input {...bind("phone")} type="tel" autoComplete="tel" maxLength={18} className="field" />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block font-semibold">
            Email
          </label>
          <input {...bind("email")} type="email" autoComplete="email" maxLength={120} className="field" />
          <FieldError id="email-error" message={errors.email} />
        </div>
        <div>
          <label htmlFor="contact-budget" className="mb-1.5 block font-semibold">
            Budget
          </label>
          <select {...bind("budget")} className="field">
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-scope" className="mb-1.5 block font-semibold">
            Message
          </label>
          <textarea {...bind("scope")} rows={4} maxLength={MAX_SCOPE} className="field resize-y" />
          <FieldError id="scope-error" message={errors.scope} />
        </div>
      </div>

      {serverError && (
        <p role="alert" className="mt-5 font-medium text-danger">
          {serverError}
        </p>
      )}
      <Button type="submit" disabled={status === "sending"} className="group mt-6 min-h-[54px] w-full rounded-2xl text-base">
        {status === "sending" ? "Sending…" : "Send message"}
        <Send size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
      </Button>
    </form>
  );
}
