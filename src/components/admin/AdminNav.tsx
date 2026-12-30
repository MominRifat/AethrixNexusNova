"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, FileText, GalleryHorizontal, Inbox, LayoutDashboard, LayoutTemplate, MessageSquareQuote, Package, Settings, Shapes, ShoppingBag, Tags, Users, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview", Icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", Icon: ShoppingBag },
  { href: "/admin/leads", label: "Messages", Icon: Inbox },
  { href: "/admin/products", label: "Products", Icon: Package },
  { href: "/admin/categories", label: "Categories", Icon: Tags },
  { href: "/admin/slides", label: "Home slider", Icon: GalleryHorizontal },
  { href: "/admin/banners", label: "Home banners", Icon: LayoutTemplate },
  { href: "/admin/services", label: "Services", Icon: Wrench },
  { href: "/admin/case-studies", label: "Case studies", Icon: FileText },
  { href: "/admin/logos", label: "Moving logos", Icon: Shapes },
  { href: "/admin/reviews", label: "Reviews", Icon: MessageSquareQuote },
  { href: "/admin/faqs", label: "Questions", Icon: CircleHelp },
  { href: "/admin/team", label: "Team", Icon: Users },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

export function AdminNav({ counts }: { counts: Record<string, number> }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="relative flex gap-1 overflow-x-auto [scrollbar-color:#3a5490_transparent] [scrollbar-width:thin] lg:flex-col">
      {LINKS.map(({ href, label, Icon }) => {
        const isActive = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn("flex min-h-11 shrink-0 items-center gap-3 rounded-[10px] px-3.5 font-medium transition-colors", isActive ? "bg-white text-ink" : "text-[#d3def5] hover:bg-white/10 hover:text-white")}
          >
            <Icon size={19} aria-hidden="true" /> {label}
            {counts[href] > 0 && (
              <span className="ml-auto rounded-full bg-cart px-2 text-sm font-semibold text-white">
                {counts[href]}
                <span className="sr-only"> new</span>
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
