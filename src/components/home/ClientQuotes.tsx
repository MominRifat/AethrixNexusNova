"use client";

import { useState } from "react";
import Image from "next/image";
import type { Review } from "@/lib/store-types";
import { cn } from "@/lib/utils";

/** A speech bubble with the people underneath. Picking a person shows what they said. */
export function ClientQuotes({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  if (!review) return null;
  return (
    <section aria-label="What our clients say" className="site-container">
      <h2 className="section-title">What our clients say</h2>
      <figure className="mt-7 flex flex-col justify-center rounded-3xl bg-brand-soft px-6 py-8 lg:mt-11 lg:min-h-[245px] lg:px-14">
        <blockquote key={review.id} className="max-w-[1000px] animate-rise text-[19px] font-medium leading-[1.24] tracking-[-0.018em] text-ink lg:text-[31px]">{review.quote}</blockquote>
        <figcaption className="mt-4 text-[17px] text-ink-3"><b className="block font-semibold text-ink">{review.name}</b>{review.role}</figcaption>
      </figure>
      <ul className="rail mt-5 auto-cols-[124px] gap-5 lg:mt-10 lg:gap-9">
        {reviews.map((r, i) => (
          <li key={r.id}>
            <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={cn("w-full text-left text-[15px] transition-opacity", i === index ? "font-medium text-ink" : "opacity-65 hover:opacity-100")}>
              <span className="relative mb-2 grid aspect-square place-items-center overflow-hidden rounded-xl bg-brand-soft text-3xl font-semibold text-brand">
                {r.image ? <Image src={r.image} alt="" fill sizes="124px" className="object-cover" /> : r.name.charAt(0)}
              </span>
              <span className="block truncate">{r.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
