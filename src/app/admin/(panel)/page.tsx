import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { all, one } from "@/lib/db";
import { formatDate, taka } from "@/lib/store-types";

export default async function OverviewPage() {
  await requireAdmin();
  const counts = await one(
    `SELECT (SELECT COUNT(*) FROM orders WHERE status = 'new') AS orders,
            (SELECT COUNT(*) FROM leads WHERE status = 'new') AS leads,
            (SELECT COUNT(*) FROM products WHERE published = 1) AS products,
            (SELECT COALESCE(SUM(COALESCE(final_price, total)), 0) FROM orders WHERE status IN ('confirmed', 'in progress', 'delivered')) AS value`
  );
  const orders = await all("SELECT id, number, name, total, offer, final_price, status, created_at FROM orders ORDER BY id DESC LIMIT 6");
  const leads = await all("SELECT id, name, company, scope, created_at FROM leads ORDER BY id DESC LIMIT 6");
  const tiles = [
    { label: "New orders", value: String(counts?.orders), href: "/admin/orders" },
    { label: "New messages", value: String(counts?.leads), href: "/admin/leads" },
    { label: "Products on the site", value: String(counts?.products), href: "/admin/products" },
    { label: "Accepted orders, from", value: taka(Number(counts?.value)), href: "/admin/orders" },
  ];
  return (
    <>
      <h1 className="text-3xl">Overview</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <li key={t.label}>
            <Link href={t.href} className="block rounded-xl border border-line bg-paper p-5 transition-colors hover:border-brand">
              {t.label}
              <span className="mt-1 block text-3xl font-semibold tracking-tight text-ink">{t.value}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-line bg-paper p-6">
          <h2 className="text-xl">Latest orders</h2>
          {orders.length === 0 && <p className="mt-3">No orders yet. Orders and price requests both appear here.</p>}
          <ul className="mt-2 divide-y divide-line">
            {orders.map((o) => (
              <li key={String(o.id)} className="flex justify-between gap-4 py-3">
                <span>
                  <strong className="block font-semibold text-ink">{String(o.name)}</strong>
                  {String(o.number)}, {String(o.status)}
                  {o.offer !== null && `, asks for ${taka(Number(o.offer))}`}
                </span>
                <span className="text-right">
                  <strong className="block font-semibold text-ink">{Number(o.final_price ?? o.total) ? taka(Number(o.final_price ?? o.total)) : "To quote"}</strong>
                  {formatDate(String(o.created_at))}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border border-line bg-paper p-6">
          <h2 className="text-xl">Latest messages</h2>
          {leads.length === 0 && <p className="mt-3">No messages yet. The contact form sends them here.</p>}
          <ul className="mt-2 divide-y divide-line">
            {leads.map((l) => (
              <li key={String(l.id)} className="py-3">
                <strong className="font-semibold text-ink">{String(l.name)}</strong> {String(l.company)}
                <span className="line-clamp-1">{String(l.scope)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
