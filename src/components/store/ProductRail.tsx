"use client";

import type { Product } from "@/lib/store-types";
import { ProductCard } from "./ProductCard";
import { Rail } from "./Rail";
import { SectionHead } from "./SectionHead";
import { TalkCard } from "./TalkCard";

export const CARD_COLUMNS = "auto-cols-[276px] sm:auto-cols-[calc((100%-48px)/3)] lg:auto-cols-[calc((100%-72px)/4)]";

export function ProductRail({ title, products, href }: { title: string; products: Product[]; href: string }) {
  if (products.length === 0) return null;
  return (
    <section aria-label={title} className="site-container">
      <Rail label={title} isMoving className={CARD_COLUMNS} head={(arrows) => <SectionHead title={title} href={href}>{arrows}</SectionHead>}>
        {products.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
        <TalkCard count={products.length} picture={4} />
      </Rail>
    </section>
  );
}
