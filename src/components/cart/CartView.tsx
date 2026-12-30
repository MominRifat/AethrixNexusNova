"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { CircleCheck, ShoppingBag, Trash2 } from "lucide-react";
import { placeOrder, type OrderState } from "@/app/(site)/actions";
import { Price } from "@/components/store/Price";
import { ProductCover } from "@/components/store/ProductCover";
import { Button, ButtonLink } from "@/components/ui/Button";
import { clearCart, removeFromCart, useCart } from "@/lib/cart";
import { taka, type Product } from "@/lib/store-types";
import { OfferField } from "./OfferField";

const FIELDS = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
  { name: "phone", label: "Phone or WhatsApp", type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: false },
  { name: "company", label: "Business name", type: "text", autoComplete: "organization", required: false },
];

export function CartView({ products }: { products: Product[] }) {
  const cart = useCart();
  const [state, submit, isPending] = useActionState<OrderState, FormData>(placeOrder, {});
  const [offer, setOffer] = useState("");
  const lines = cart.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    if (!product) return [];
    const picked = product.options.map((o, i) => o.choices.find((c) => c.label === item.choices[i]) ?? o.choices[0]);
    const price = product.price === null ? null : product.price + picked.reduce((s, c) => s + c.add, 0);
    return [{ item, product, price, detail: product.options.map((o, i) => `${o.name}: ${picked[i].label}`).join(", ") }];
  });
  const total = lines.reduce((s, l) => s + (l.price ?? 0), 0);
  const hasQuote = lines.some((l) => l.price === null);

  useEffect(() => {
    if (state.number) clearCart();
  }, [state.number]);

  if (state.number) {
    return (
      <div role="status" className="site-container flex flex-col items-center py-16 text-center">
        <CircleCheck size={52} className="text-ok" aria-hidden="true" />
        <h2 className="mt-5 text-3xl">Order received</h2>
        <p className="mt-3 max-w-md text-lg">
          Your order number is <strong className="text-ink">{state.number}</strong>. We will call you within 24 hours to confirm the
          details and the final price. Nothing has been charged.
        </p>
        <ButtonLink href="/products" variant="line" className="mt-7">
          Keep browsing
        </ButtonLink>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="site-container flex flex-col items-center py-14 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-soft text-brand">
          <ShoppingBag size={28} aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl">Your cart is empty</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/products?category=systems" variant="line">
            Browse systems
          </ButtonLink>
          <ButtonLink href="/products?category=stores" variant="line">
            Browse stores
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="site-container grid items-start gap-x-14 gap-y-12 py-10 lg:grid-cols-[1.25fr_1fr]">
      <ul className="border-t border-line">
        {lines.map(({ item, product, price, detail }) => (
          <li key={product.slug} className="flex gap-4 border-b border-line py-5 sm:gap-6">
            <ProductCover product={{ ...product, badge: "" }} className="h-24 w-24 shrink-0 sm:h-32 sm:w-32" />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg leading-snug tracking-normal">
                <Link href={`/products/${product.slug}`} className="hover:text-brand">
                  {product.name}
                </Link>
              </h2>
              {detail && <p className="mt-1 text-[0.95rem]">{detail}</p>}
              <Price price={price} className="mt-2 text-lg" />
            </div>
            <button
              type="button"
              onClick={() => removeFromCart(item.slug)}
              aria-label={`Remove ${product.name}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] text-ink-3 transition-colors hover:bg-[#fdecea] hover:text-danger"
            >
              <Trash2 size={19} />
            </button>
          </li>
        ))}
      </ul>

      <form
        // Submitting by hand keeps what was typed if the order fails.
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          data.set("items", JSON.stringify(lines.map((l) => l.item)));
          startTransition(() => submit(data));
        }}
        className="rounded-2xl bg-mist p-6 sm:p-8"
      >
        <h2 className="text-2xl">Send your order</h2>
        <p className="mt-2">You do not pay here. We call you, talk it through, and agree the final price together.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.name} className="block font-medium text-ink">
              {f.label}
              {!f.required && <span className="font-normal text-ink-3"> (optional)</span>}
              <input name={f.name} type={f.type} autoComplete={f.autoComplete} required={f.required} maxLength={120} className="field mt-1.5 font-normal" />
            </label>
          ))}
          <label className="block font-medium text-ink sm:col-span-2">
            Anything we should know? <span className="font-normal text-ink-3">(optional)</span>
            <textarea name="note" rows={3} maxLength={2000} className="field mt-1.5 font-normal" />
          </label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
        </div>
        <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5 text-ink">
          <span className="font-semibold">Starting total</span>
          <span className="text-2xl font-semibold">
            {total > 0 ? taka(total) : "To quote"}
            {total > 0 && hasQuote && <span className="block text-right text-sm font-normal text-ink-3">plus quoted items</span>}
          </span>
        </div>
        <OfferField value={offer} onChange={setOffer} hasPrice={total > 0} />
        {state.error && (
          <p role="alert" className="mt-4 rounded-[10px] bg-[#fdecea] px-4 py-3 font-medium text-danger">
            {state.error}
          </p>
        )}
        <Button type="submit" variant="cart" disabled={isPending} className="mt-5 min-h-[52px] w-full">
          {isPending ? "Sending…" : Number(offer) > 0 ? "Send order with my price" : "Send order"}
        </Button>
      </form>
    </div>
  );
}
