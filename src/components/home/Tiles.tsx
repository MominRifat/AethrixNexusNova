import Link from "next/link";
import { Lock, Minus, Plus, Shirt, ShoppingBag, Watch } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { taka, type Banner, type Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";

const STOCK = [["Miniket rice, 5 kg", 24, "৳420"], ["Mustard oil, 1 L", 40, "৳210"], ["Red lentils, 1 kg", 60, "৳135"]] as const;
const INVOICES = [["#b41f4f", "left-[6%] top-[108px]"], ["#0b6b50", "left-[24%] top-[142px]"], ["#14296b", "left-[43%] top-[176px]"]] as const;
const SET = [
  { Icon: Shirt, tone: "bg-[linear-gradient(160deg,#c9f2dc,#35a876)] text-[#07472d]" },
  { Icon: Watch, tone: "bg-[linear-gradient(160deg,#e3d4ff,#8a63dd)] text-[#33156f]" },
  { Icon: ShoppingBag, tone: "bg-[linear-gradient(160deg,#ffd2df,#ee5c86)] text-[#6d0e2d]" },
];

/** A number that rolls over to the next one. */
function Roll({ from, to, className }: { from: string; to: string; className?: string }) {
  return (
    <span className="inline-block h-[1.5em] overflow-hidden text-right leading-[1.5em]">
      <span className={cn("in in-roll block -translate-y-1/2", className)}>
        <span className="block">{from}</span>
        <span className="block">{to}</span>
      </span>
    </span>
  );
}

function CheckoutArt() {
  return (
    <>
      <div className="absolute inset-y-0 left-0 grid w-[52%] place-items-center pt-14 text-[#4b515c]">
        <ShoppingBag strokeWidth={0.8} className="h-[68%] w-[68%] fill-white/60" />
      </div>
      <div className="absolute bottom-6 right-5 w-[58%] max-w-[316px] rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-24px_rgb(11_29_75/0.5)] lg:bottom-[33px] lg:right-[30px] lg:p-[26px]">
        <p className="text-lg font-semibold leading-snug lg:text-[22px]">Cotton panjabi, blue</p>
        <p className="mt-4 inline-flex items-center gap-6 rounded-xl border border-[#c9d1e0] px-4 py-2.5 text-lg font-semibold"><Minus size={18} /> <Roll from="1" to="2" /> <Plus size={18} /></p>
        <p className="mt-4 flex justify-between text-lg font-semibold lg:text-[22px]">Total <Roll from="৳1,450" to="৳2,900" className="[--late:1.3s]" /></p>
        <p className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand py-3.5 font-semibold text-white lg:text-lg"><Lock size={18} /> Confirm order</p>
      </div>
    </>
  );
}

function StockArt() {
  return (
    <div className="absolute inset-x-5 bottom-5 top-[92px] flex flex-col justify-between">
      {STOCK.map(([name, count, price], i) => (
        <p key={name} className="flex items-center gap-4">
          <span className="h-[72px] w-[72px] shrink-0 rounded-xl" style={{ background: ["#f5e7c4", "#ffd670", "#e98766"][i] }} />
          <span className="min-w-0 flex-1 font-medium">{name}</span>
          <span className="in in-fall rounded-lg border border-white/35 px-3.5 py-1.5" style={{ "--late": `${1040 + i * 110}ms` } as React.CSSProperties}>{count}</span>
          <span className="w-14 text-right text-lg font-semibold">{price}</span>
        </p>
      ))}
      <p className="flex justify-between rounded-[10px] bg-white px-5 py-3 font-semibold text-ink">Items to reorder <span>3</span></p>
    </div>
  );
}

function InvoiceArt() {
  return INVOICES.map(([color, place], i) => (
    <div key={color} style={{ "--back": 2 - i } as React.CSSProperties} className={cn("in in-fan absolute h-[330px] w-[46%] bg-white text-sm shadow-[0_20px_40px_-20px_rgb(60_40_0/0.7)]", place)}>
      <p className="px-5 py-4 text-lg font-semibold text-white" style={{ background: color }}>Invoice</p>
      <div className="space-y-3 p-5 text-ink">
        <p>Your shop<br />Order 1042</p>
        <p className="flex justify-between border-t border-line pt-3">Panjabi <span>৳1,450</span></p>
        <p className="flex justify-between">Delivery <span>৳80</span></p>
        <p className="flex justify-between text-base font-semibold" style={{ color }}>Total <span>৳1,530</span></p>
      </div>
    </div>
  ));
}

function SetArt() {
  return (
    <div className="absolute inset-x-5 bottom-0 top-[92px] flex items-center justify-between lg:inset-x-10">
      {SET.map(({ Icon, tone }, i) => (
        <div key={tone} className="contents">
          {i > 0 && <span className="in in-pop z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-lg"><Plus size={20} /></span>}
          <span style={{ "--way": i - 1 } as React.CSSProperties} className={cn("in in-join grid aspect-[3/4.6] w-[25%] place-items-center rounded-[28px] shadow-xl", tone)}><Icon strokeWidth={1.1} className="h-3/5 w-3/5" /></span>
        </div>
      ))}
    </div>
  );
}

/** Colours, sizes and drawings of the four tiles. The words come from the admin panel. */
const TILES = [
  { layout: "tile-checkout", look: "bg-[linear-gradient(140deg,#e7e9e6,#c8ccca)] text-ink lg:col-span-7 lg:h-[430px]", Art: CheckoutArt },
  { layout: "tile-stock", look: "on-ink bg-[#1b1d26] text-white lg:col-span-5 lg:h-[430px]", Art: StockArt },
  { layout: "tile-invoice", look: "bg-[#ffd24f] text-ink lg:col-span-5 lg:h-[424px]", Art: InvoiceArt },
  { layout: "tile-set", look: "bg-[#e2dbf8] text-ink lg:col-span-7 lg:h-[424px]", Art: SetArt },
];

export function Tiles({ banners, products }: { banners: Banner[]; products: Product[] }) {
  const tiles = TILES.flatMap((t) => banners.filter((b) => b.layout === t.layout).map((banner) => ({ ...t, banner })));
  if (tiles.length === 0) return null;
  return (
    <section data-play="" aria-label="Popular things to add">
      <div className="mb-5 flex min-h-11 items-center justify-between gap-6">
        <h2 className="text-[28px] lg:text-[35px]">Popular things to add</h2>
        <ButtonLink href="/products" variant="line" className="shrink-0">Browse products</ButtonLink>
      </div>
      <ul className="grid gap-3 lg:grid-cols-12">
        {tiles.map(({ banner, look, Art }) => {
          const price = products.find((p) => banner.link === `/products/${p.slug}`)?.price;
          return (
            <li key={banner.id} className={cn("group relative h-[430px] overflow-hidden rounded-3xl", look)}>
              <div aria-hidden="true"><Art /></div>
              <div className="relative px-5 pt-5 lg:px-[23px]">
                <h3 className="flex flex-wrap items-baseline gap-x-3 text-[20px] text-current lg:text-[22.4px]">
                  <Link href={banner.link} className="after:absolute after:inset-0 after:content-[''] hover:underline">{banner.title}</Link>
                  {price != null && <span className="text-lg font-bold">From {taka(price)}</span>}
                </h3>
                <p className="mt-0.5 text-[15px]">{banner.summary}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
