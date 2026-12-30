import { HandCoins } from "lucide-react";
import { taka } from "@/lib/store-types";

interface OfferFieldProps {
  value: string;
  onChange: (value: string) => void;
  hasPrice: boolean;
}

/** Lets a customer write the price that works for them, in the order itself. */
export function OfferField({ value, onChange, hasPrice }: OfferFieldProps) {
  const amount = Number(value);
  return (
    <div className="mt-5 rounded-2xl border-[1.5px] border-brand/30 bg-paper p-4 sm:p-5">
      <label htmlFor="cart-offer" className="flex items-center gap-2.5 font-semibold text-ink">
        <HandCoins size={20} aria-hidden="true" className="shrink-0 text-brand" />
        <span>
          {hasPrice ? "Price too high? Write your price" : "Write your budget"} <span className="font-normal text-ink-3">(optional)</span>
        </span>
      </label>
      <div className="relative mt-3">
        <span aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-ink">
          ৳
        </span>
        <input
          id="cart-offer"
          name="offer"
          type="number"
          inputMode="numeric"
          min={1}
          max={100000000}
          step={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby="cart-offer-hint"
          className="field !pl-10 text-lg font-semibold"
        />
      </div>
      <p id="cart-offer-hint" aria-live="polite" className="mt-2 text-[15px]">
        {amount > 0 ? `We will call you about ${taka(amount)} and agree the price together.` : "Leave it empty if the price is fine."}
      </p>
    </div>
  );
}
