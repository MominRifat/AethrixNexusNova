"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";

const item = "relative flex h-16 flex-1 flex-col items-center justify-center gap-1 text-[13px] font-semibold";

/** Fixed bar at the bottom of phones and tablets. */
export function MobileBar({ cartCount, isMenuOpen, onMenu, onLeave }: { cartCount: number; isMenuOpen: boolean; onMenu: () => void; onLeave: () => void }) {
  const pathname = usePathname();
  const link = (href: string) => ({
    href,
    onClick: onLeave,
    "aria-current": pathname === href && !isMenuOpen ? ("page" as const) : undefined,
    className: cn(item, pathname === href && !isMenuOpen ? "text-brand" : "text-ink-2"),
  });
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] xl:hidden">
      <Link {...link("/")}>
        <House size={21} aria-hidden="true" /> Home
      </Link>
      <button type="button" onClick={onMenu} aria-expanded={isMenuOpen} aria-controls="mobile-menu" className={cn(item, isMenuOpen ? "text-brand" : "text-ink-2")}>
        {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />} Menu
      </button>
      <Link {...link("/cart")}>
        <ShoppingBag size={21} aria-hidden="true" /> Cart
        {cartCount > 0 && (
          <span className="absolute left-1/2 top-1.5 ml-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-cart px-1 text-[11px] leading-none text-white">{cartCount}</span>
        )}
      </Link>
      <Link {...link("/contact")}>
        <Phone size={21} aria-hidden="true" /> Contact
      </Link>
    </div>
  );
}
