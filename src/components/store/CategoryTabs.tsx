"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "./CategoryIcon";

export interface CategoryTab {
  label: string;
  href: string;
  /** Empty for the tab that shows everything. */
  icon: string;
  isActive: boolean;
}

/** One swipeable row on phones and tablets, wrapping on wide screens. The chosen one is always in sight. */
export function CategoryTabs({ tabs }: { tabs: CategoryTab[] }) {
  const row = useRef<HTMLElement>(null);
  const active = tabs.findIndex((t) => t.isActive);

  useEffect(() => {
    const link = row.current?.children[active];
    if (!row.current || !(link instanceof HTMLElement)) return;
    row.current.scrollTo({ left: link.offsetLeft - (row.current.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav
      ref={row}
      aria-label="Categories"
      className="relative -mx-5 flex gap-2 overflow-x-auto scroll-smooth px-5 py-1 [scrollbar-width:none] motion-reduce:scroll-auto lg:mx-0 lg:min-w-0 lg:flex-1 lg:flex-wrap lg:px-0"
    >
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          scroll={false}
          aria-current={t.isActive ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full pl-3.5 pr-4 text-[15px] font-semibold transition-colors",
            t.isActive ? "bg-ink text-white" : "bg-mist text-ink hover:bg-brand-soft hover:text-brand"
          )}
        >
          <span className={t.isActive ? "text-mint" : "text-brand"}>{t.icon ? <CategoryIcon name={t.icon} size={18} /> : <LayoutGrid size={18} aria-hidden="true" />}</span>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
