"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { subscribe, type SubscribeState } from "@/app/(site)/actions";
import { ProductCover } from "@/components/store/ProductCover";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/lib/store-types";

export function Newsletter({ products }: { products: { product: Product; category: string }[] }) {
  const [state, action, isSending] = useActionState<SubscribeState, FormData>(subscribe, {});
  return (
    <section aria-label="News by email" className="bg-[#f5f8fe]">
      <div className="site-container grid items-center gap-x-12 gap-y-12 py-12 lg:min-h-[437px] lg:grid-cols-[1fr_480px]">
        <div>
          <h2 className="section-title">Hear about new products first</h2>
          <p className="mt-4 max-w-[500px] text-[17px] leading-[26px]">Leave your email and we will write when something new is ready. Tell us any time and we will take you off the list.</p>
          {state.isDone ? (
            <p role="status" className="mt-5 max-w-[520px] rounded-[10px] bg-[#e3f6ec] px-4 py-3.5 font-semibold text-ok">You are on the list. Thank you.</p>
          ) : (
            <form action={action} className="mt-5 max-w-[520px]">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input type="email" name="email" required maxLength={120} autoComplete="email" aria-label="Your email" aria-describedby="subscribe-note" aria-invalid={state.error ? true : undefined} placeholder="you@company.com" className="field sm:max-w-[372px]" />
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <Button type="submit" disabled={isSending} className="px-6"><Mail size={18} aria-hidden="true" /> {isSending ? "Saving" : "Subscribe"}</Button>
              </div>
              {state.error && <p role="alert" className="mt-2 font-medium text-danger">{state.error}</p>}
            </form>
          )}
          <p id="subscribe-note" className="mt-3 text-sm text-ink-3">We use your email for this only.</p>
        </div>
        {products.length > 0 && (
          <div>
            <h3 className="text-base">New in the store</h3>
            <ul className="mt-3 border-t border-line">
              {products.map(({ product, category }) => (
                <li key={product.slug} className="border-b border-line">
                  <Link href={`/products/${product.slug}`} className="group flex items-center gap-3.5 py-2.5 text-ink">
                    <ProductCover product={{ ...product, badge: "" }} className="h-[52px] w-[64px] shrink-0 rounded-md" />
                    <span className="min-w-0 flex-1 text-sm text-ink-3"><b className="block truncate text-base font-semibold text-ink group-hover:text-brand">{product.name}</b>{category}</span>
                    <ArrowRight size={18} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/products" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">See all products <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
