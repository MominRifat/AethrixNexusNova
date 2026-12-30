"use client";

import { useState } from "react";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { Laptop, Phone } from "./Devices";
import { accentOf } from "./MiniScreen";
import { ProductCover } from "./ProductCover";

export function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const tint = { background: `color-mix(in srgb, ${accentOf(product.preview)} 16%, white)` };
  const views = [{ label: "Overview", art: <ProductCover product={{ ...product, badge: "" }} className="h-full rounded-none sm:aspect-auto" /> }];
  if (!product.preview.startsWith("icon:")) {
    views.push(
      {
        label: "On a computer",
        art: (
          <div className="grid h-full place-items-center p-[8%]" style={tint}>
            <Laptop preview={product.preview} className="w-full" />
          </div>
        ),
      },
      {
        label: "On a phone",
        art: (
          <div className="grid h-full place-items-center p-[5%]" style={tint}>
            <Phone preview={product.preview} className="h-full max-h-[520px]" />
          </div>
        ),
      }
    );
  }
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {views.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {views.map((v, i) => (
            <button
              key={v.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn("min-h-11 rounded-[10px] border px-3 py-2 text-sm leading-tight transition-colors sm:w-24", i === index ? "border-brand bg-brand-soft font-semibold text-brand-deep" : "border-line hover:border-brand")}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div role="img" aria-label={`${product.name}: ${views[index].label.toLowerCase()}`} className="aspect-square overflow-hidden rounded-2xl border border-line sm:aspect-[1/0.92]">
          {views[index].art}
        </div>
        {!product.image && !product.preview.startsWith("icon:") && <p className="mt-2 text-sm">Example screens with sample data. Yours is designed for you.</p>}
      </div>
    </div>
  );
}
