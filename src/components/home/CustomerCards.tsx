"use client";

import { Rail } from "@/components/store/Rail";
import { SectionHead } from "@/components/store/SectionHead";
import type { Review } from "@/lib/store-types";

/** Shown until the first review is added in the admin panel. These are our terms, not reviews. */
const PROMISES = [
  { title: "You own everything", text: "The design, the source code and every account are handed over to you when the project is finished.", name: "Source code", role: "Handed over at the end" },
  { title: "A written price first", text: "You get the price in writing after we understand the scope, and before any work starts.", name: "Clear price", role: "Agreed before we begin" },
  { title: "Training for your team", text: "We show your staff how to use the system before launch, in Bangla or English.", name: "Training", role: "Before launch" },
];

export function CustomerCards({ reviews }: { reviews: Review[] }) {
  const title = reviews.length > 0 ? "What customers say" : "What you can count on";
  const cards = reviews.length > 0 ? reviews.map((r) => ({ title: "", text: r.quote, name: r.name, role: r.role })) : PROMISES;
  return (
    <section aria-label={title} className="site-container">
      <Rail label={title} className="auto-cols-[86%] sm:auto-cols-[calc((100%-24px)/2)] lg:auto-cols-[calc((100%-48px)/3)]" head={(arrows) => <SectionHead title={title}>{arrows}</SectionHead>}>
        {cards.map((c) => (
          <li key={c.name + c.text} className="flex min-h-[260px] flex-col rounded-2xl border border-line p-6 lg:min-h-[340px]">
            {c.title && <h3 className="text-lg">{c.title}</h3>}
            <p className="mt-3 text-base leading-[1.6]">{c.text}</p>
            <div className="mt-auto flex items-center gap-3 border-t border-line pt-5 text-sm">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft font-semibold text-brand">{c.name.charAt(0)}</span>
              <p><b className="block text-[15px] font-semibold text-ink">{c.name}</b>{c.role}</p>
            </div>
          </li>
        ))}
      </Rail>
    </section>
  );
}
