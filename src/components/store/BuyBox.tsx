"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ExternalLink, ShoppingBag } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { addToCart, useCart } from "@/lib/cart";
import type { Product } from "@/lib/store-types";
import { taka } from "@/lib/store-types";
import { Price } from "./Price";
import { PriceTalk } from "./PriceTalk";

export function BuyBox({ product }: { product: Product }) {
  const [choices, setChoices] = useState(() => product.options.map((o) => o.choices[0].label));
  const router = useRouter();
  const isInCart = useCart().some((i) => i.slug === product.slug);
  const extra = product.options.reduce((sum, o, i) => sum + (o.choices.find((c) => c.label === choices[i])?.add ?? 0), 0);

  return (
    <div className="mt-6">
      {product.options.map((option, i) => (
        <fieldset key={option.name} className="mb-5">
          <legend className="mb-2 font-semibold text-ink">{option.name}</legend>
          <div className="grid auto-rows-fr grid-cols-3 gap-2">
            {option.choices.map((choice) => (
              <label
                key={choice.label}
                className="relative flex min-h-[54px] cursor-pointer flex-col justify-center rounded-[10px] border border-[#c9d1e0] px-2.5 py-1.5 text-[15px] sm:px-3.5 leading-tight text-ink transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand-soft has-checked:shadow-[inset_0_0_0_1px_var(--color-brand)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
              >
                <input
                  type="radio"
                  name={`option-${i}`}
                  checked={choices[i] === choice.label}
                  onChange={() => setChoices(choices.map((c, n) => (n === i ? choice.label : c)))}
                  className="peer sr-only"
                />
                <Check size={16} aria-hidden="true" strokeWidth={2.6} className="absolute right-3 top-1/2 hidden -translate-y-1/2 text-brand sm:peer-checked:block" />
                <span className="sm:pr-4">{choice.label}</span>
                {choice.add > 0 && <span className="mt-0.5 whitespace-nowrap text-sm text-ink-3">+{taka(choice.add)}</span>}
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <Price price={product.price === null ? null : product.price + extra} oldPrice={product.oldPrice} className="text-[2rem] tracking-tight" />
      <p className="mt-1">
        {product.price === null ? "We look at your setup first, then quote." : "No payment here. After you order we call you and agree the final price."}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button
          variant="cart"
          className="min-h-[52px] flex-1 basis-40"
          onClick={() => {
            addToCart({ slug: product.slug, choices });
            router.push("/cart");
          }}
        >
          Order now <ArrowRight size={18} aria-hidden="true" />
        </Button>
        <Button variant="line" className="min-h-[52px] flex-1 basis-40" onClick={() => addToCart({ slug: product.slug, choices })}>
          <ShoppingBag size={19} aria-hidden="true" /> {isInCart ? "Update cart" : "Add to cart"}
        </Button>
        {product.demoUrl && (
          <ButtonLink href={product.demoUrl} target="_blank" rel="noopener noreferrer" variant="line" className="min-h-[52px] flex-1 basis-36">
            <ExternalLink size={17} aria-hidden="true" /> Live demo
          </ButtonLink>
        )}
      </div>
      <PriceTalk item={{ slug: product.slug, choices }} hasPrice={product.price !== null} />
      <div aria-live="polite">
        {isInCart && (
          <div className="mt-3 flex animate-rise items-center justify-between gap-3 rounded-[10px] bg-[#e5f6ee] px-4 py-3 font-medium text-ok">
            In your cart
            <ButtonLink href="/cart" className="min-h-10 px-4">
              Go to cart
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}
