import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Crumbs {
  title: string;
  crumbs?: { label: string; href: string }[];
}

export function Breadcrumb({ title, crumbs = [] }: Crumbs) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {[{ label: "Home", href: "/" }, ...crumbs].map((c) => (
          <li key={c.href} className="flex items-center gap-2">
            <Link href={c.href} className="hover:text-brand hover:underline">
              {c.label}
            </Link>
            <ChevronRight size={14} aria-hidden="true" className="text-ink-3" />
          </li>
        ))}
        <li aria-current="page" className="font-medium text-ink">
          {title}
        </li>
      </ol>
    </nav>
  );
}

export function PageHead({ title, crumbs, count, children }: Crumbs & { count?: number; children?: React.ReactNode }) {
  return (
    <div className="site-container pt-[30px]">
      <Breadcrumb title={title} crumbs={crumbs} />
      <h1 className="display mt-[25px]">
        {title}
        {count !== undefined && <sup className="ml-1.5 align-super text-[0.32em] font-semibold tracking-normal text-ink-3">{count}</sup>}
      </h1>
      {children}
    </div>
  );
}
