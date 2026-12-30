"use client";

import { useRef, useState } from "react";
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
  const words = useRef<HTMLUListElement>(null);
  const items = products.filter((p, i) => WORDS[p.preview] && products.findIndex((x) => x.preview === p.preview) === i).slice(0, 6);
  const product = items[index];
  if (!product) return null;
  const choose = (i: number) => {
    setIndex(i);
    // On phones the words are one row that slides; the chosen one comes to the start.
    const list = words.current;
    const word = list?.children[i];
    if (list && word instanceof HTMLElement) list.scrollTo({ left: word.offsetLeft - 20, behavior: "smooth" });
  };
  const go = (step: number) => choose((index + step + items.length) % items.length);

  return (
    <section data-play="" aria-label="Find a system for your business" className="site-container">
      <div
        className="on-ink relative flex flex-col overflow-hidden rounded-3xl pb-5 text-white transition-colors duration-500 lg:block lg:h-[600px] lg:pb-0"
        style={{ backgroundColor: `color-mix(in srgb, ${accentOf(product.preview)} 72%, #071234)` }}
      >
        <div className="relative z-10 pt-6 lg:w-[400px] lg:pl-[57px] lg:pr-0 lg:pt-[33px]">
          <h2 className="px-5 text-[26px] font-medium leading-tight lg:px-0">Find yours by business</h2>
          <ul ref={words} className="mt-2 flex gap-6 overflow-x-auto px-5 [scrollbar-width:none] lg:mt-[18px] lg:block lg:overflow-visible lg:px-0">
            {items.map((p, i) => (
              <li key={p.slug} className="in in-word" style={{ "--late": `${i * 55}ms` } as React.CSSProperties}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => choose(i)}
                  className={cn(
                    "min-h-11 whitespace-nowrap rounded-lg text-left text-[32px] font-medium leading-[44px] tracking-[-0.03em] transition-colors duration-200 lg:text-[52px] lg:leading-[59px]",
                    i === index ? "text-white" : "text-white/70 hover:text-white"
                  )}
                >
                  {WORDS[p.preview]}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div key={product.slug} aria-live="polite" className="relative z-10 mt-3 animate-rise px-5 lg:absolute lg:left-[57px] lg:top-[458px] lg:mt-0 lg:w-[250px] lg:px-0">
          <h3 className="text-xl leading-snug tracking-normal lg:text-base">{product.name}</h3>
          <Price price={product.price} className="mt-1 text-white [&_span]:text-white" />
          <ButtonLink href={`/products/${product.slug}`} variant="white" className="mt-3">
            View details <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>

        <div aria-hidden="true" className="relative mx-5 mt-7 pb-[70px] sm:pb-[90px] lg:absolute lg:pb-0 lg:inset-y-0 lg:left-[29%] lg:right-[3.4%] lg:m-0 lg:h-auto">
          <div className="in in-tilt relative aspect-[767/477] w-full overflow-hidden rounded-[13px] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.5)] [--late:120ms] lg:absolute lg:shadow-none lg:left-[9.8%] lg:right-0 lg:top-[57px] lg:w-auto lg:rounded-[13px]">
            <Reel index={index}>{items.map((p) => <MiniScreen key={p.slug} preview={p.preview} className="h-full w-full shrink-0" />)}</Reel>
          </div>
          <div className="in in-tilt absolute -right-1 bottom-0 aspect-[159/320] w-[31%] overflow-hidden [--late:330ms] lg:bottom-auto lg:right-auto rounded-[22px] border-[5px] border-[#10131c] bg-white lg:left-0 lg:top-[330px] lg:w-[159px] lg:rounded-[26px]">
            <Reel index={index} className="delay-[45ms]">{items.map((p) => <div key={p.slug} className="h-full w-full shrink-0"><PhoneScreen preview={p.preview} /></div>)}</Reel>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-5 flex h-12 w-fit items-center gap-1 rounded-full bg-white p-1 text-ink lg:absolute lg:bottom-5 lg:left-1/2 lg:m-0">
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
