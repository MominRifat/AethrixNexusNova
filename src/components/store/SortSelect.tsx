"use client";

import { useRouter } from "next/navigation";

export function SortSelect({ options, value }: { options: { label: string; href: string }[]; value: string }) {
  const router = useRouter();
  return (
    <label className="flex h-11 items-center gap-2 rounded-[10px] border border-[#c9d1e0] pl-3.5 has-focus-visible:border-brand">
      Sort
      <select value={value} onChange={(e) => router.push(e.target.value, { scroll: false })} className="h-full cursor-pointer rounded-[10px] bg-transparent pr-2 font-semibold text-ink outline-none">
        {options.map((o) => (
          <option key={o.href} value={o.href}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
