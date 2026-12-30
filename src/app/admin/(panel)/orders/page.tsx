import { StatusForm } from "@/components/admin/forms";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/db";
import { ORDER_STATUSES, formatDate, taka } from "@/lib/store-types";
import { setOrderStatus } from "../../actions";

interface Line {
  name: string;
  choices: string[];
  price: number | null;
}

export default async function OrdersPage() {
  await requireAdmin();
  const orders = await all("SELECT * FROM orders ORDER BY id DESC LIMIT 200");
  return (
    <>
      <h1 className="text-3xl">Orders</h1>
      {orders.length === 0 && <p className="mt-4">No orders yet. They appear here when someone sends their cart.</p>}
      <ul className="mt-6 space-y-4">
        {orders.map((o) => {
          const lines = JSON.parse(String(o.items)) as Line[];
          return (
            <li key={String(o.id)} className="rounded-xl border border-line bg-paper p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl">{String(o.name)}</h2>
                  <p>
                    {String(o.number)}, {formatDate(String(o.created_at))}
                    {o.company ? `, ${String(o.company)}` : ""}
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-5">
                    <a href={`tel:${String(o.phone).replace(/[^\d+]/g, "")}`} className="font-medium text-brand hover:underline">
                      {String(o.phone)}
                    </a>
                    <a href={`mailto:${String(o.email)}`} className="font-medium text-brand hover:underline">
                      {String(o.email)}
                    </a>
                  </p>
                </div>
                <StatusForm action={setOrderStatus.bind(null, Number(o.id))} statuses={ORDER_STATUSES} value={String(o.status)} label={`Status of ${String(o.number)}`} />
              </div>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {lines.map((l) => (
                  <li key={l.name} className="flex justify-between gap-4 py-3">
                    <span>
                      <strong className="block font-semibold text-ink">{l.name}</strong>
                      {l.choices.join(", ")}
                    </span>
                    <span className="shrink-0 text-ink">{l.price === null ? "To quote" : taka(l.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-right font-semibold text-ink">{Number(o.total) ? `From ${taka(Number(o.total))}` : "To quote"}</p>
              {o.note ? <p className="mt-2 whitespace-pre-line rounded-[10px] bg-mist px-4 py-3">{String(o.note)}</p> : null}
            </li>
          );
        })}
      </ul>
    </>
  );
}
