"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, ShoppingBag } from "lucide-react";
import { SearchBox } from "@/components/store/SearchBox";
import { useCart } from "@/lib/cart";
import { Logo } from "./Logo";
import { MobileBar } from "./MobileBar";
import { NavMenu, type MenuItem } from "./NavMenu";

const tool = "flex h-[52px] items-center gap-3.5 whitespace-nowrap rounded-[10px] px-2.5 text-sm font-semibold leading-[18px] text-ink transition-colors hover:bg-brand-soft hover:text-brand-deep";

export function Header({ menu, productCategories }: { menu: MenuItem[]; productCategories: Record<string, string> }) {
  const [isOpen, setIsOpen] = useState(false);
  const cart = useCart();
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onChange = () => setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [isOpen]);

  const phoneLinks = [...menu.flatMap((m) => (m.isGroup ? (m.links ?? []) : [m])), { label: "About us", href: "/about" }, { label: "Contact", href: "/contact" }];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-3 px-5 xl:h-[75px] xl:gap-3.5">
        <Logo className="xl:mr-3.5" />
        <NavMenu menu={menu} productCategories={productCategories} />
        <SearchBox hasShortcut className="ml-auto min-w-0 max-w-[276px] flex-1" />
        <div className="hidden gap-1 xl:flex">
          <Link href="/cart" prefetch className={tool}>
            <span className="relative">
              <ShoppingBag key={cart.length} size={24} strokeWidth={1.8} aria-hidden="true" className={cart.length > 0 ? "animate-hop" : undefined} />
              {cart.length > 0 && (
                <span key={cart.length} aria-hidden="true" className="absolute -right-2 -top-2 grid h-[18px] min-w-[18px] animate-pop place-items-center rounded-full bg-cart px-1 text-[11px] leading-none text-white">
                  {cart.length}
                </span>
              )}
            </span>
            <span>
              Cart
              <span className="block text-[13px] font-medium leading-[17px] text-ink-3">{cart.length ? `${cart.length} ${cart.length === 1 ? "item" : "items"}` : "Empty"}</span>
            </span>
          </Link>
          <Link href="/contact" prefetch className={tool}>
            <Phone size={22} strokeWidth={1.8} aria-hidden="true" /> Contact
          </Link>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-menu" data-lenis-prevent className="absolute inset-x-0 top-full h-[calc(100dvh-56px)] overflow-y-auto bg-paper px-5 pb-40 pt-2 xl:hidden">
          <nav aria-label="Mobile">
            {phoneLinks.map((link) => (
              <Link key={link.label} href={link.href} onClick={close} className="block border-b border-line py-4 text-lg font-semibold text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
      <MobileBar cartCount={cart.length} isMenuOpen={isOpen} onMenu={() => setIsOpen((o) => !o)} onLeave={close} />
    </header>
  );
}
