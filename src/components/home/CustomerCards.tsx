"use client";

import Image from "next/image";
import { Rail } from "@/components/store/Rail";
import { SectionHead } from "@/components/store/SectionHead";
import type { Review } from "@/lib/store-types";

/** Shown until the first review is added in the admin panel. These are our terms, not reviews. */
const PROMISES = [
  { title: "You own everything", text: "The design, the source code and every account are handed over to you when the project is finished." },
  { title: "A written price first", text: "You get the price in writing after we understand the scope, and before any work starts." },
  { title: "Training for your team", text: "We show your staff how to use the system before launch, in Bangla or English." },
];

export function CustomerCards({ reviews }: { reviews: Review[] }) {
  const title = reviews.length > 0 ? "What customers say" : "What you can count on";
  return (
    <section aria-label={title} className="site-container">
      <Rail label={title} className="auto-cols-[86%] sm:auto-cols-[calc((100%-24px)/2)] lg:auto-cols-[calc((100%-48px)/3)]" head={(arrows) => <SectionHead title={title}>{arrows}</SectionHead>}>
        {reviews.length > 0
          ? reviews.map((r) => (
              <li key={r.name + r.quote} className="flex min-h-[260px] flex-col rounded-2xl border border-line p-6 lg:min-h-[340px]">
                <p className="mt-3 text-base leading-[1.6]">{r.quote}</p>
                <div className="mt-auto flex items-center gap-3 border-t border-line pt-5 text-sm">
                  <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft font-semibold text-brand">{r.name.charAt(0)}</span>
                  <p><b className="block text-[15px] font-semibold text-ink">{r.name}</b>{r.role}</p>
                </div>
              </li>
            ))
          : PROMISES.map((p, i) => (
              <li key={p.title} className="group rounded-[24px] border border-line p-3">
                <div className="relative aspect-[1000/573] overflow-hidden rounded-[16px] bg-brand-soft">
                  <Image src={`/showcase/promise-${i}.webp`} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 86vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                </div>
                <h3 className="px-3 pt-5 text-xl">{p.title}</h3>
                <p className="px-3 pb-4 pt-2 leading-[1.6]">{p.text}</p>
              </li>
            ))}
      </Rail>
    </section>
  );
}
