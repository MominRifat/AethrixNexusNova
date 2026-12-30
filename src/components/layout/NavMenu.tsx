"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ProductCover } from "@/components/store/ProductCover";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";

export interface MenuLink {
  label: string;
  href: string;
}

export interface MenuItem extends MenuLink {
  /** Category addresses this item stands for. It is marked while one of them is open. */
  categories?: string[];
  links?: MenuLink[];
  products?: Pick<Product, "slug" | "name" | "image" | "preview" | "badge">[];
  /** Only gathers other links, so the phone menu lists those instead. */
  isGroup?: boolean;
}

/** Exactly one item can be current: the page decides it, never the shared "/products" address. */
function useCurrentItem(menu: MenuItem[], productCategories: Record<string, string>) {
  const pathname = usePathname();
  const params = useSearchParams();
  if (pathname.startsWith("/products")) {
    const category = pathname === "/products" ? params.get("category") : productCategories[pathname.split("/")[2]];
    if (category) return menu.findIndex((m) => m.categories?.includes(category));
    return pathname === "/products" && !params.get("q") ? menu.findIndex((m) => m.isGroup) : -1;
  }
  return menu.findIndex((m) => !m.categories && (pathname === m.href || pathname.startsWith(`${m.href}/`)));
}

function Panel({ item }: { item: MenuItem }) {
  const { products = [], links = [] } = item;
  return (
    <div className="animate-rise rounded-[20px] bg-brand-soft p-2 shadow-[0_24px_60px_-20px_rgb(11_29_75/0.35)]">
      {products.length > 0 ? (
        <ul className="grid gap-5 rounded-[14px] bg-paper p-5" style={{ gridTemplateColumns: `repeat(${Math.min(products.length, 3)}, 200px)` }}>
          {products.map((p) => (
            <li key={p.slug} className="min-w-0">
              <Link href={`/products/${p.slug}`} title={p.name} className="group block text-[15px] font-semibold leading-snug text-ink hover:text-brand">
                <ProductCover product={p} className="mb-2.5" />
                <span className="block truncate">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="min-w-64 rounded-[14px] bg-paper p-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block whitespace-nowrap rounded-[10px] px-3 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-soft hover:text-brand-deep">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {!item.isGroup && (
        <Link href={item.href} className="flex min-h-11 items-center gap-2 px-4 text-[15px] font-semibold text-brand hover:underline">
          All {item.label.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function NavMenu({ menu, productCategories }: { menu: MenuItem[]; productCategories: Record<string, string> }) {
  // One number, so two menus can never be open together.
  const [open, setOpen] = useState(-1);
  const nav = useRef<HTMLElement>(null);
  const current = useCurrentItem(menu, productCategories);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(-1);
    const onPress = (e: PointerEvent) => !nav.current?.contains(e.target as Node) && setOpen(-1);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label="Main" className="hidden xl:block" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(-1)}>
      <ul className="flex gap-0.5">
        {menu.map((item, i) => {
          const hasPanel = Boolean(item.products?.length || item.links?.length);
          const isOpen = open === i;
          return (
            <li
              key={item.label}
              className="relative flex"
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(hasPanel ? i : -1)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(-1)}
            >
              <Link
                href={item.href}
                prefetch
                aria-current={current === i ? "page" : undefined}
                onClick={() => setOpen(-1)}
                className={cn(
                  "relative flex h-9 items-center whitespace-nowrap rounded-lg pl-3 text-[15px] font-semibold transition-colors",
                  hasPanel ? "pr-8" : "pr-3",
                  isOpen && "bg-brand-soft",
                  isOpen || current === i ? "text-brand-deep" : "text-ink hover:text-brand-deep",
                  current === i && "after:absolute after:inset-x-0 after:-bottom-[7px] after:h-0.5 after:bg-brand"
                )}
              >
                {item.label}
              </Link>
              {hasPanel && (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${item.label} menu`}
                  onClick={(e) => (e.detail === 0 || !isOpen) && setOpen(isOpen ? -1 : i)}
                  className="absolute right-0 top-0 grid h-9 w-8 place-items-center rounded-lg text-ink-3"
                >
                  <ChevronDown size={15} aria-hidden="true" className={cn("transition-transform", isOpen && "rotate-180")} />
                </button>
              )}
              {isOpen && (
                <div className="absolute -left-5 top-full pt-7" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(-1)}>
                  <Panel item={item} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
