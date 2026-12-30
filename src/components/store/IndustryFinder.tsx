"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { MiniScreen, PhoneScreen, accentOf } from "./MiniScreen";
import { Price } from "./Price";

const WORDS: Record<string, string> = {
  "system:school": "Education",
  "system:clinic": "Healthcare",
  "system:pos": "Retail",
  "system:hr": "Offices",
  "system:restaurant": "Restaurants",
  "system:property": "Property",
  "store:fashion": "Fashion",
  "store:grocery": "Grocery",
  "store:gadget": "Gadgets",
  "store:company": "Companies",
};

/** Screens side by side; choosing another one slides them along. */
function Reel({ index, className, children }: { index: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex h-full transition-transform duration-[560ms] ease-[cubic-bezier(0.45,0,0.2,1)]", className)} style={{ transform: `translateX(${-100 * index}%)` }}>
      {children}
    </div>
  );
}

/** Lists the kinds of business that have a drawn screen, and shows the matching product. */
export function IndustryFinder({ products }: { products: Product[] }) {
  const [index, setIndex] = useState(0);
  const items = products.filter((p, i) => WORDS[p.preview] && products.findIndex((x) => x.preview === p.preview) === i).slice(0, 6);
  const product = items[index];
  if (!product) return null;
  const go = (step: number) => setIndex((index + step + items.length) % items.length);

  return (
    <section data-play="" aria-label="Find a system for your business" className="site-container">
      <div
        className="on-ink relative overflow-hidden rounded-3xl text-white transition-colors duration-500 lg:h-[600px]"
        style={{ backgroundColor: `color-mix(in srgb, ${accentOf(product.preview)} 72%, #071234)` }}
      >
        <div className="relative z-10 px-5 pt-6 lg:w-[400px] lg:pl-[57px] lg:pr-0 lg:pt-[33px]">
          <h2 className="text-xl font-medium lg:text-[26px]">Find yours by business</h2>
          <ul className="mt-4 lg:mt-[18px]">
            {items.map((p, i) => (
              <li key={p.slug} className="in in-word" style={{ "--late": `${i * 55}ms` } as React.CSSProperties}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "rounded-lg text-left text-[32px] font-medium leading-[40px] tracking-[-0.03em] transition-colors duration-200 lg:text-[52px] lg:leading-[59px]",
                    i === index ? "text-white" : "text-white/70 hover:text-white"
                  )}
                >
                  {WORDS[p.preview]}
                </button>
              </li>
            ))}
          </ul>
          <div key={product.slug} aria-live="polite" className="mt-5 animate-rise lg:absolute lg:left-[57px] lg:top-[458px] lg:mt-0 lg:w-[250px]">
            <h3 className="text-lg leading-snug tracking-normal lg:text-base">{product.name}</h3>
            <Price price={product.price} className="mt-1 text-white [&_span]:text-white" />
            <ButtonLink href={`/products/${product.slug}`} variant="white" className="mt-3">
              View details <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div aria-hidden="true" className="relative ml-10 mt-7 h-[250px] sm:h-[380px] lg:absolute lg:inset-y-0 lg:left-[29%] lg:right-[3.4%] lg:m-0 lg:h-auto">
          <div className="in in-tilt absolute right-0 top-0 aspect-[767/477] w-full overflow-hidden rounded-l-[13px] [--late:120ms] lg:left-[9.8%] lg:right-0 lg:top-[57px] lg:w-auto lg:rounded-[13px]">
            <Reel index={index}>{items.map((p) => <MiniScreen key={p.slug} preview={p.preview} className="h-full w-full shrink-0" />)}</Reel>
          </div>
          <div className="in in-tilt absolute -left-5 top-[90px] [--late:330ms] aspect-[159/320] w-[110px] overflow-hidden rounded-[22px] border-[5px] border-[#10131c] bg-white lg:left-0 lg:top-[330px] lg:w-[159px] lg:rounded-[26px]">
            <Reel index={index} className="delay-[45ms]">{items.map((p) => <div key={p.slug} className="h-full w-full shrink-0"><PhoneScreen preview={p.preview} /></div>)}</Reel>
          </div>
        </div>

        <div className="absolute bottom-5 right-5 z-10 flex h-12 items-center gap-1 rounded-full bg-white p-1 text-ink lg:left-1/2 lg:right-auto">
          <button type="button" onClick={() => go(-1)} aria-label="Previous example" className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-soft">
            <ArrowLeft size={18} />
          </button>
          {items.map((p, i) => (
            <span key={p.slug} aria-hidden="true" className={cn("h-[7px] rounded-full transition-all duration-300", i === index ? "w-[22px] bg-ink" : "w-[7px] bg-[#b9c3d8]")} />
          ))}
          <button type="button" onClick={() => go(1)} aria-label="Next example" className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-soft">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
