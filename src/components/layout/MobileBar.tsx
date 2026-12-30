"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home", Icon: House },
  { href: "/products", label: "Products", Icon: LayoutGrid },
  { href: "/cart", label: "Cart", Icon: ShoppingBag },
  { href: "/contact", label: "Contact", Icon: Phone },
];

const item = "relative flex h-[60px] flex-1 flex-col items-center gap-1 pt-1.5 text-xs font-semibold transition-colors duration-200";
const iconBox = "relative grid h-[30px] w-[52px] place-items-center";

// `prefetch` loads these few pages in full ahead of time, about 13 KB each, so they open at once.
/** Floating bar at the bottom of phones and tablets. A blue pill slides to the page you are on. */
export function MobileBar({ cartCount, isMenuOpen, onMenu, onLeave }: { cartCount: number; isMenuOpen: boolean; onMenu: () => void; onLeave: () => void }) {
  const pathname = usePathname();
  const active = isMenuOpen ? LINKS.length : LINKS.findIndex(({ href }) => (href === "/" ? pathname === "/" : pathname.startsWith(href)));

  return (
    <div className="fixed inset-x-3 bottom-[calc(10px+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-[480px] rounded-[22px] border border-line bg-paper px-1.5 py-0.5 shadow-[0_12px_32px_-8px_rgb(11_29_75/0.35)] xl:hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-1.5 top-2">
        <div
          className={cn("flex w-1/5 justify-center transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", active < 0 && "opacity-0")}
          style={{ translate: `${Math.max(active, 0) * 100}% 0` }}
        >
          <span className="h-[30px] w-[52px] rounded-full bg-brand" />
        </div>
      </div>
      {LINKS.map(({ href, label, Icon }, i) => (
        <Link key={href} href={href} prefetch onClick={onLeave} aria-current={active === i ? "page" : undefined} className={cn(item, active === i ? "text-brand" : "text-ink-2")}>
          <span className={cn(iconBox, active === i && "text-white")}>
            <Icon key={href === "/cart" ? cartCount : 0} size={20} aria-hidden="true" className={href === "/cart" && cartCount > 0 ? "animate-hop" : undefined} />
            {href === "/cart" && cartCount > 0 && (
              <span key={cartCount} className="absolute right-1.5 top-[-3px] grid h-[18px] min-w-[18px] animate-pop place-items-center rounded-full bg-cart px-1 text-[11px] leading-none text-white ring-2 ring-paper">
                {cartCount}
              </span>
            )}
          </span>
          {label}
        </Link>
      ))}
      <button type="button" onClick={onMenu} aria-expanded={isMenuOpen} aria-controls="mobile-menu" className={cn(item, isMenuOpen ? "text-brand" : "text-ink-2")}>
        <span className={cn(iconBox, isMenuOpen && "text-white")}>{isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</span>
        Menu
      </button>
    </div>
  );
}
