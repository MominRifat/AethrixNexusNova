"use client";

import { useEffect, useRef } from "react";
import { riseOnView } from "@/lib/rise";

interface RiseListProps {
  /** The element to draw, when it is not a list of links. */
  as?: "ul" | "div" | "dl";
  className?: string;
  children: React.ReactNode;
}

/** Its children rise into place one after another as they scroll into view. */
export function RiseList({ as: Tag = "ul", className, children }: RiseListProps) {
  const list = useRef<HTMLElement | null>(null);
  const keep = (el: HTMLElement | null) => {
    list.current = el;
  };
  useEffect(() => (list.current ? riseOnView(list.current) : undefined), []);
  return (
    <Tag ref={keep} className={className}>
      {children}
    </Tag>
  );
}
