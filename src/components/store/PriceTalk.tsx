"use client";

import { startTransition, useActionState, useState } from "react";
import { CircleCheck, HandCoins } from "lucide-react";
import { placeOrder, type OrderState } from "@/app/(site)/actions";
import { Button } from "@/components/ui/Button";
import type { CartItem } from "@/lib/cart";

/** For someone who wants another price: they write theirs and we call before anything is ordered. */
export function PriceTalk({ item, hasPrice }: { item: CartItem; hasPrice: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, submit, isPending] = useActionState<OrderState, FormData>(placeOrder, {});

  if (state.number) {
    return (
      <div role="status" className="mt-3 flex gap-3 rounded-xl bg-[#e5f6ee] p-5 text-ink">
        <CircleCheck size={24} aria-hidden="true" className="shrink-0 text-ok" />
        <p>
          <strong className="block font-semibold">We got your price</strong>
          We will call you to talk about it. Nothing is ordered yet. Your number is {state.number}.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-3">
      <Button variant="soft" aria-expanded={isOpen} aria-controls="price-talk" onClick={() => setIsOpen(!isOpen)} className="min-h-[52px] w-full">
        <HandCoins size={19} aria-hidden="true" /> {hasPrice ? "Price too high? Write your price" : "Tell us your budget"}
      </Button>
      {isOpen && (
        <form
          id="price-talk"
          // Submitting by hand keeps what was typed if something is wrong.
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            data.set("items", JSON.stringify([item]));
            startTransition(() => submit(data));
          }}
          className="mt-3 animate-rise rounded-xl bg-mist p-5"
        >
          <p>Write the price that works for you. We call you and agree it together before you order.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block font-medium text-ink sm:col-span-2">
              Your price in taka
              <input name="offer" type="number" inputMode="numeric" min={1} max={100000000} step={1} required className="field mt-1.5 font-normal" />
            </label>
            <label className="block font-medium text-ink">
              Your name
              <input name="name" autoComplete="name" required maxLength={100} className="field mt-1.5 font-normal" />
            </label>
            <label className="block font-medium text-ink">
              Phone or WhatsApp
              <input name="phone" type="tel" autoComplete="tel" required maxLength={18} className="field mt-1.5 font-normal" />
            </label>
            <label className="block font-medium text-ink sm:col-span-2">
              Message <span className="font-normal text-ink-3">(optional)</span>
              <textarea name="note" rows={2} maxLength={2000} className="field mt-1.5 font-normal" />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
          </div>
          {state.error && (
            <p role="alert" className="mt-4 rounded-[10px] bg-[#fdecea] px-4 py-3 font-medium text-danger">
              {state.error}
            </p>
          )}
          <Button type="submit" disabled={isPending} className="mt-4 min-h-12 w-full">
            {isPending ? "Sending…" : "Send my price"}
          </Button>
        </form>
      )}
    </div>
  );
}
