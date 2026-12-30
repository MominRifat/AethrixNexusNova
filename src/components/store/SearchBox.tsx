"use client";

import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchBox({ className, hasShortcut = false, initial = "" }: { className?: string; hasShortcut?: boolean; initial?: string }) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!hasShortcut) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || target.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasShortcut]);

  return (
    <form action="/products" role="search" className={cn("relative", className)}>
      <Search size={18} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
      <input
        ref={input}
        name="q"
        type="search"
        defaultValue={initial}
        aria-label="Search products"
        placeholder="Search"
        className="h-11 w-full rounded-[10px] border border-transparent bg-[#eef2f8] pl-11 text-[15px] text-ink placeholder:text-ink-3 focus:border-brand focus:bg-white min-[1400px]:pr-11"
      />
      {hasShortcut && (
        <kbd aria-hidden="true" className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-[5px] border min-[1400px]:block border-line bg-white px-1.5 font-sans text-sm text-ink-3">
          /
        </kbd>
      )}
    </form>
  );
}
