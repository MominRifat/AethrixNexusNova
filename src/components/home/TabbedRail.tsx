"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MiniScreen } from "@/components/store/MiniScreen";
import { ProductCard } from "@/components/store/ProductCard";
import { CARD_COLUMNS } from "@/components/store/ProductRail";
import { Rail } from "@/components/store/Rail";
import { SectionHead } from "@/components/store/SectionHead";
import { TalkCard } from "@/components/store/TalkCard";
import type { Category, Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";

const PICTURES: Record<string, number> = { stores: 0, systems: 1, websites: 2, academic: 3, "add-ons": 5 };

/** Categories as tabs above one row of products. With a panel, the first card introduces the category. */
export function TabbedRail({ title, categories, products, hasPanel = false }: { title: string; categories: Category[]; products: Product[]; hasPanel?: boolean }) {
  const tabs = categories.filter((c) => products.some((p) => p.category === c.slug));
  const [picked, setPicked] = useState(0);
  const current = tabs[picked] ?? tabs[0];
  if (!current) return null;
  const items = products.filter((p) => p.category === current.slug);
  const href = `/products?category=${current.slug}`;
  const drawing = items.find((p) => !p.preview.startsWith("icon"))?.preview ?? "store:gadget";

  return (
    <section aria-label={title} className="site-container">
      <Rail
        key={current.slug}
        label={`${title}, ${current.name}`}
        className={CARD_COLUMNS}
        head={(arrows) => (
          <>
            <SectionHead title={title} href={href} className="lg:mb-4">{arrows}</SectionHead>
            <div role="group" aria-label={title} className="rail mb-7 auto-cols-max gap-[26px] border-b border-line">
              {tabs.map((c, i) => (
                <button key={c.slug} type="button" aria-pressed={c === current} onClick={() => setPicked(i)} className={cn("h-[46px] border-b-2 text-base transition-colors", c === current ? "border-brand font-semibold text-ink" : "border-transparent font-medium text-ink-3 hover:text-ink")}>
                  {c.name}
                </button>
              ))}
            </div>
          </>
        )}
      >
        {hasPanel && (
          <li className="h-full">
            <Link href={href} className="group flex h-full min-h-[380px] flex-col overflow-hidden rounded-[20px] bg-brand-soft p-2 text-ink">
              <span aria-hidden="true" className="relative block flex-1 overflow-hidden rounded-[14px] bg-[linear-gradient(160deg,#2f6bea,#1745ab)]">
                <MiniScreen preview={drawing} className="absolute left-7 top-9 aspect-[16/12] w-[430px] rounded-lg transition-transform duration-500 group-hover:-translate-y-2" />
              </span>
              <span className="px-3 pb-4 pt-4 text-lg font-semibold">
                {current.name}
                <span className="mt-1.5 flex items-center gap-2 text-[15px] text-brand">View all <ArrowRight size={16} aria-hidden="true" /></span>
              </span>
            </Link>
          </li>
        )}
        {items.map((p) => (
          <li key={p.slug}><ProductCard product={p} /></li>
        ))}
        <TalkCard count={items.length + (hasPanel ? 1 : 0)} picture={PICTURES[current.slug] ?? 4} />
      </Rail>
    </section>
  );
}
