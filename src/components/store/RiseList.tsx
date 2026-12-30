"use client";

import { useEffect, useRef } from "react";
import { riseOnView } from "@/lib/rise";

/** A list whose cards rise into place as they scroll into view. */
export function RiseList({ className, children }: { className?: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => (list.current ? riseOnView(list.current) : undefined), []);
  return (
    <ul ref={list} className={className}>
      {children}
    </ul>
  );
}
