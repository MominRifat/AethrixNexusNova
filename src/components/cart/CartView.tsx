"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { CircleCheck, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { placeOrder, type OrderState } from "@/app/(site)/actions";
import { Price } from "@/components/store/Price";
import { ProductCover } from "@/components/store/ProductCover";
import { ButtonLink } from "@/components/ui/Button";
import { clearCart, removeFromCart, useCart } from "@/lib/cart";
import { taka, type Product } from "@/lib/store-types";
import { OfferField } from "./OfferField";
import { OrderForm } from "./OrderForm";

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
    <div className="site-container grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-6 pb-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-8">
      <div>
        <ul className="border-t border-line">
          {lines.map(({ item, product, price, detail }) => (
            <li key={product.slug} className="flex gap-4 border-b border-line py-4 sm:gap-5">
              <ProductCover product={{ ...product, badge: "" }} className="h-20 w-20 shrink-0 sm:h-28 sm:w-28" />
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
        <ButtonLink href="/products" variant="soft" className="mt-4 w-full">
          <Plus size={18} aria-hidden="true" /> Add another product
        </ButtonLink>
        <div className="flex items-baseline justify-between py-5 text-ink">
          <span className="text-lg font-semibold">Starting total</span>
          <span className="text-[1.7rem] font-semibold leading-none">
            {total > 0 ? taka(total) : "To quote"}
            {total > 0 && hasQuote && <span className="mt-1.5 block text-right text-sm font-normal text-ink-3">plus quoted items</span>}
          </span>
        </div>
        <OfferField value={offer} onChange={setOffer} hasPrice={total > 0} />
      </div>

      <OrderForm
        error={state.error}
        isPending={isPending}
        hasOffer={Number(offer) > 0}
        onSend={(data) => {
          data.set("items", JSON.stringify(lines.map((l) => l.item)));
          startTransition(() => submit(data));
        }}
      />
    </div>
  );
}
