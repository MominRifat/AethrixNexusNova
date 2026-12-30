"use client";

import { usePathname } from "next/navigation";

/** A short fade on each new page, replayed because the key changes. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <div key={usePathname()} className="page-in">
      {children}
    </div>
  );
}
