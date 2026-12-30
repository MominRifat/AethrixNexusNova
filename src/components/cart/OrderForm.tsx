"use client";

import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const ORDER_FORM_ID = "order-form";

interface OrderFormProps {
  error?: string;
  isPending: boolean;
  hasOffer: boolean;
  onSend: (data: FormData) => void;
}

const label = "block font-medium text-ink";
const input = "field mt-1.5 font-normal";

/** Two fields are enough to order. The rest opens on a click. The price field sits outside and joins by id. */
export function OrderForm({ error, isPending, hasOffer, onSend }: OrderFormProps) {
  const more = useRef<HTMLDetailsElement>(null);

  return (
    <form
      id={ORDER_FORM_ID}
      // Submitting by hand keeps what was typed if the order fails.
      onSubmit={(e) => {
        e.preventDefault();
        onSend(new FormData(e.currentTarget));
      }}
      // A field with a mistake must be in view for the browser to point at it.
      onInvalidCapture={(e) => {
        if (more.current?.contains(e.target as Node)) more.current.open = true;
      }}
      className="rounded-[24px] bg-mist p-5 sm:p-7 lg:sticky lg:top-24"
    >
      <h2 className="text-2xl">Send your order</h2>
      <p className="mt-1.5">You do not pay here. We call you and agree the final price together.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" type="text" autoComplete="name" required maxLength={120} className={input} />
        </label>
        <label className={label}>
          Phone or WhatsApp
          <input name="phone" type="tel" autoComplete="tel" required maxLength={120} className={input} />
        </label>
      </div>
      <details ref={more} className="group mt-4 rounded-2xl border-[1.5px] border-line bg-paper">
        <summary className="flex min-h-[50px] list-none items-center justify-between gap-3 px-4 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <span>
            Email, business or a note <span className="font-normal text-ink-3">(optional)</span>
          </span>
          <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="grid gap-4 px-4 pb-4 pt-1 sm:grid-cols-2">
          <label className={label}>
            Email
            <input name="email" type="email" autoComplete="email" maxLength={120} className={input} />
          </label>
          <label className={label}>
            Business name
            <input name="company" type="text" autoComplete="organization" maxLength={120} className={input} />
          </label>
          <label className={`${label} sm:col-span-2`}>
            Anything we should know?
            <textarea name="note" rows={2} maxLength={2000} className={input} />
          </label>
        </div>
      </details>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      {error && (
        <p role="alert" className="mt-4 rounded-[10px] bg-[#fdecea] px-4 py-3 font-medium text-danger">
          {error}
        </p>
      )}
      <Button type="submit" variant="cart" disabled={isPending} className="mt-5 min-h-[52px] w-full">
        {isPending ? "Sending…" : hasOffer ? "Send order with my price" : "Send order"}
      </Button>
    </form>
  );
}
