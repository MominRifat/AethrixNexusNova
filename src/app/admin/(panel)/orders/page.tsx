import { AmountForm, StatusForm } from "@/components/admin/forms";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/db";
import { ORDER_STATUSES, formatDate, taka } from "@/lib/store-types";
import { setFinalPrice, setOrderStatus } from "../../actions";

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
      {orders.length === 0 && <p className="mt-4">No orders yet. Orders and price requests both appear here.</p>}
      <ul className="mt-6 space-y-4">
        {orders.map((o) => {
          const lines = JSON.parse(String(o.items)) as Line[];
          return (
            <li key={String(o.id)} className="rounded-xl border border-line bg-paper p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="flex flex-wrap items-center gap-2 text-xl">
                    {String(o.name)}
                    {o.offer !== null && <span className="rounded-full bg-[#ffeede] px-3 py-0.5 text-sm font-semibold text-cart-deep">Wants to talk about the price</span>}
                  </h2>
                  <p>
                    {String(o.number)}, {formatDate(String(o.created_at))}
                    {o.company ? `, ${String(o.company)}` : ""}
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-5">
                    <a href={`tel:${String(o.phone).replace(/[^\d+]/g, "")}`} className="font-medium text-brand hover:underline">
                      {String(o.phone)}
                    </a>
                    {o.email ? (
                      <a href={`mailto:${String(o.email)}`} className="font-medium text-brand hover:underline">
                        {String(o.email)}
                      </a>
                    ) : null}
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
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <AmountForm action={setFinalPrice.bind(null, Number(o.id))} name="final_price" label="Final price" value={o.final_price === null ? "" : String(o.final_price)} />
                <p className="ml-auto text-right font-semibold text-ink">
                  {Number(o.total) ? `Listed from ${taka(Number(o.total))}` : "To quote"}
                  {o.offer !== null && <span className="block text-cart-deep">Customer&apos;s price {taka(Number(o.offer))}</span>}
                </p>
              </div>
              {o.note ? <p className="mt-2 whitespace-pre-line rounded-[10px] bg-mist px-4 py-3">{String(o.note)}</p> : null}
            </li>
          );
        })}
      </ul>
    </>
  );
}
