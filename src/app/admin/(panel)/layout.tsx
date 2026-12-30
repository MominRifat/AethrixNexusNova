import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { Logo } from "@/components/layout/Logo";
import { requireAdmin } from "@/lib/auth";
import { all, isTemporaryDatabase } from "@/lib/db";
import { logoutAction } from "../actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const [row] = await all(
    "SELECT (SELECT COUNT(*) FROM orders WHERE status = 'new') AS orders, (SELECT COUNT(*) FROM leads WHERE status = 'new') AS leads"
  );
  const action = "flex min-h-11 items-center gap-3 rounded-[10px] px-3.5 text-[#d3def5] transition-colors hover:bg-white/10 hover:text-white";
  return (
    <div className="min-h-dvh bg-mist lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="on-ink flex flex-col gap-5 bg-ink p-4 text-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:py-6">
        <div className="px-2">
          <Logo inverted />
        </div>
        <AdminNav counts={{ "/admin/orders": Number(row.orders), "/admin/leads": Number(row.leads) }} />
        <div className="flex flex-wrap lg:mt-auto lg:flex-col">
          <Link href="/" className={action}>
            <ExternalLink size={19} aria-hidden="true" /> Open website
          </Link>
          <form action={logoutAction}>
            <button type="submit" className={`${action} w-full`}>
              <LogOut size={19} aria-hidden="true" /> Sign out
            </button>
          </form>
          <p className="hidden break-all px-3.5 pt-2 text-sm text-[#b4c3e6] lg:block">{admin.email}</p>
        </div>
      </aside>
      <main id="main-content" className="min-w-0 px-5 py-8 sm:px-9">
        {isTemporaryDatabase && (
          <p role="alert" className="mb-6 rounded-[10px] bg-[#fff1e3] px-4 py-3 font-medium text-cart-deep">
            No database is connected, so changes made here will be lost. Set DATABASE_URL and DATABASE_AUTH_TOKEN on the host.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
