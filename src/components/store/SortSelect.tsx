"use client";

import { useRouter } from "next/navigation";
import { ArrowDownUp, ChevronDown } from "lucide-react";

export function SortSelect({ options, value }: { options: { label: string; href: string }[]; value: string }) {
  const router = useRouter();
  return (
    <label className="relative flex h-11 min-w-0 flex-1 items-center rounded-full bg-mist text-ink transition-colors hover:bg-brand-soft has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand lg:flex-none">
      <ArrowDownUp size={17} aria-hidden="true" className="pointer-events-none absolute left-4 text-brand" />
      <span className="sr-only">Sort by</span>
      <select
        value={value}
        onChange={(e) => router.push(e.target.value, { scroll: false })}
        className="h-full w-full cursor-pointer appearance-none truncate rounded-full bg-transparent pl-10 pr-10 text-[15px] font-semibold outline-none"
      >
        {options.map((o) => (
          <option key={o.href} value={o.href}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown size={17} aria-hidden="true" className="pointer-events-none absolute right-4 text-ink-3" />
    </label>
  );
}
