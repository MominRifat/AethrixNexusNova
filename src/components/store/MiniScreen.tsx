import { Banknote, Bell, Laptop, MessageCircle, ScanBarcode, Search, Server, Shirt, ShoppingBag, ShoppingBasket, Truck, type LucideIcon } from "lucide-react";
import { SYSTEMS } from "@/lib/systems";
import { cn } from "@/lib/utils";
import { FashionShop, GadgetShop, PerfumeShop } from "./ShopScreens";

/** Interface drawings sized in cqw, so the same screen works as a thumbnail or a full laptop. */
const ACCENTS: Record<string, string> = {
  school: "#1f57d1",
  clinic: "#0b7f73",
  pos: "#b45309",
  hr: "#6236c9",
  restaurant: "#b42335",
  property: "#2f6b3c",
  fashion: "#1c1c22",
  grocery: "#2c7a34",
  gadget: "#1745ab",
  company: "#0b1d4b",
};

const STORES: Record<string, { title: string; line: string; menu: string[]; items: string[]; Icon: LucideIcon }> = {
  fashion: { title: "New season, new look", line: "Panjabi, sarees and everyday wear", menu: ["Men", "Women", "Kids", "Sale"], items: ["Cotton panjabi", "Silk saree", "Denim shirt", "Kurti"], Icon: Shirt },
  grocery: { title: "Fresh to your door", line: "Order before noon, get it today", menu: ["Rice", "Fish", "Fruit", "Offers"], items: ["Miniket rice", "Hilsa", "Mango", "Mustard oil"], Icon: ShoppingBasket },
  gadget: { title: "Gear you can trust", line: "Official warranty on every item", menu: ["Phones", "Laptops", "Audio", "Deals"], items: ["Laptop", "Headphone", "Smart watch", "Charger"], Icon: Laptop },
  company: { title: "We build what lasts", line: "Construction and interiors", menu: ["About", "Services", "Projects", "Contact"], items: ["Homes", "Offices", "Interiors", "Repairs"], Icon: ShoppingBag },
};

const ICONS: Record<string, LucideIcon> = { wallet: Banknote, chat: MessageCircle, truck: Truck, bell: Bell, barcode: ScanBarcode, server: Server };

export const accentOf = (preview: string) => ACCENTS[preview.split(":")[1]] ?? "#1f57d1";

function SystemMini({ id }: { id: string }) {
  const system = SYSTEMS.find((s) => s.id === id) ?? SYSTEMS[0];
  const accent = ACCENTS[system.id];
  const max = Math.max(...system.chart);
  return (
    <div className="flex h-full bg-white text-[1.9cqw] leading-tight text-ink">
      <div className="plane w-[21%] shrink-0 p-[2cqw] text-white [--z:190px]" style={{ background: accent }}>
        <p className="font-semibold">{system.name}</p>
        <ul className="mt-[2.5cqw] space-y-[0.6cqw]">
          {system.modules.map((m, i) => (
            <li key={m} className={cn("rounded-[0.8cqw] px-[1.2cqw] py-[1cqw]", i === 0 && "bg-white/20")}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[1.8cqw] bg-mist p-[2cqw]">
        <div className="plane grid grid-cols-3 gap-[1.4cqw] [--z:300px]">
          {system.stats.map((s) => (
            <div key={s.label} className="rounded-[1cqw] bg-white p-[1.5cqw]">
              <p className="text-[1.6cqw] text-ink-3">{s.label}</p>
              <p className="mt-[0.4cqw] text-[2.9cqw] font-semibold">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="plane flex min-h-[18cqw] flex-1 [--z:380px] flex-col rounded-[1cqw] bg-white p-[1.6cqw]">
          <p className="font-semibold">{system.chartLabel}</p>
          <div className="mt-[1.4cqw] flex min-h-[12cqw] flex-1 items-end gap-[1.4cqw]">
            {system.chart.map((v, i) => (
              <span key={i} className="cover-bar flex-1 rounded-t-[0.6cqw]" style={{ "--i": i, height: `${(v / max) * 100}%`, background: accent, opacity: v === max ? 1 : 0.32 } as React.CSSProperties} />
            ))}
          </div>
        </div>
        <div className="plane rounded-[1cqw] bg-white px-[1.6cqw] [--z:190px]">
          {system.rows.map((r) => (
            <div key={r.name} className="flex items-center justify-between border-b border-line py-[1.2cqw] last:border-0">
              <span>
                <b className="font-semibold">{r.name}</b> <span className="text-ink-3">{r.detail}</span>
              </span>
              <span style={{ color: accent }}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StoreMini({ id }: { id: string }) {
  const store = STORES[id] ?? STORES.fashion;
  const accent = ACCENTS[id] ?? ACCENTS.fashion;
  const { Icon } = store;
  return (
    <div className="flex h-full flex-col bg-white text-[1.9cqw] leading-tight text-ink">
      <div className="plane flex items-center justify-between bg-white px-[2.5cqw] py-[1.8cqw] [--z:190px]">
        <Icon className="h-[3.4cqw] w-[3.4cqw]" style={{ color: accent }} />
        <span className="flex gap-[2.6cqw]">{store.menu.map((m) => <span key={m}>{m}</span>)}</span>
        <Search className="h-[2.4cqw] w-[2.4cqw]" />
      </div>
      <div className="plane flex items-center justify-between px-[4cqw] py-[3.4cqw] text-white [--z:300px]" style={{ background: accent }}>
        <div>
          <p className="text-[4.6cqw] font-semibold tracking-tight">{store.title}</p>
          <p className="mt-[0.8cqw] text-[2.1cqw] opacity-85">{store.line}</p>
        </div>
        <Icon className="h-[13cqw] w-[13cqw] opacity-90" strokeWidth={1.2} />
      </div>
      <div className="plane grid flex-1 grid-cols-4 [--z:380px] gap-[1.6cqw] p-[2.5cqw]">
        {store.items.map((item, i) => (
          <div key={item}>
            <div className="grid h-[13cqw] place-items-center rounded-[1cqw]" style={{ background: `color-mix(in srgb, ${accent} ${8 + i * 4}%, white)` }}>
              <Icon className="h-[6cqw] w-[6cqw]" strokeWidth={1.3} style={{ color: accent }} />
            </div>
            <p className="mt-[1cqw] font-semibold">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const SHOPS: Record<string, () => React.ReactNode> = { gadget: GadgetShop, fashion: FashionShop, perfume: PerfumeShop };

export function MiniScreen({ preview, className }: { preview: string; className?: string }) {
  const [kind, id] = preview.split(":");
  const Shop = kind === "shop" ? SHOPS[id] : undefined;
  if (Shop) return <div aria-hidden="true" className={cn("overflow-hidden [container-type:inline-size]", className)}><Shop /></div>;
  return (
    <div aria-hidden="true" className={cn("overflow-hidden [container-type:inline-size]", className)}>
      {kind === "store" ? <StoreMini id={id} /> : <SystemMini id={id} />}
    </div>
  );
}

/** The same screen without a frame, so its parts can move apart in 3D. */
export function ScreenPlanes({ preview, className }: { preview: string; className?: string }) {
  const [kind, id] = preview.split(":");
  return (
    <div className="[container-type:inline-size]">
      <div className={cn("planes shadow-[0_30px_60px_-24px_rgb(11_29_75/0.5)]", className)}>{kind === "store" ? <StoreMini id={id} /> : <SystemMini id={id} />}</div>
    </div>
  );
}

/** The square cover on a product card: a screen in a window with a phone, or an icon tile. */
export function CoverArt({ preview, name }: { preview: string; name: string }) {
  const [kind, id] = preview.split(":");
  if (kind === "icon") {
    const Icon = ICONS[id] ?? Server;
    return (
      <div aria-hidden="true" className="relative h-full overflow-hidden bg-[#e9f2ff] [container-type:size]">
        <p className="mx-auto mt-[13cqmin] max-w-[86%] text-balance text-center text-[8cqmin] font-semibold leading-[1.1] tracking-tight text-brand-deep">{name}</p>
        <span className="mx-auto mt-[7cqmin] grid h-[38cqmin] w-[38cqmin] place-items-center rounded-[11cqmin] bg-white text-brand">
          <Icon className="h-[20cqmin] w-[20cqmin]" strokeWidth={1.5} />
        </span>
        <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[19%] w-full">
          <path d="M0 46C90 4 170 14 240 40s110 24 160-6v56H0Z" fill="#35b4ff" />
          <path d="M0 62c90-34 160-26 236-2s114 22 164-8v38H0Z" fill="#1f57d1" />
        </svg>
      </div>
    );
  }
  const accent = accentOf(preview);
  return (
    <div className="relative h-full overflow-hidden" style={{ background: `color-mix(in srgb, ${accent} 22%, white)` }}>
      <MiniScreen preview={preview} className="absolute left-[7%] top-[9%] h-[74%] w-[118%] rounded-xl shadow-[0_18px_40px_-16px_rgb(11_29_75/0.5)]" />
      <div className="cover-phone absolute overflow-hidden bottom-[-9%] right-[7%] h-[66%] w-[33%] rounded-[1.1rem] border-[3px] border-ink bg-white shadow-[0_14px_30px_-10px_rgb(11_29_75/0.55)]">
        <PhoneScreen preview={preview} />
      </div>
    </div>
  );
}

export function PhoneScreen({ preview }: { preview: string }) {
  const [kind, id] = preview.split(":");
  const accent = accentOf(preview);
  const system = SYSTEMS.find((s) => s.id === id) ?? SYSTEMS[0];
  const store = STORES[id];
  const max = Math.max(...system.chart);
  const title = kind === "store" ? store?.title : system.summary;
  const rows = kind === "store" ? store?.items ?? [] : system.rows.map((r) => r.name);
  return (
    <div aria-hidden="true" className="h-full overflow-hidden leading-tight text-ink [container-type:inline-size]">
      <div className="flex h-full flex-col">
      <div className="px-[9cqw] pb-[8cqw] pt-[14cqw] text-[8.5cqw] font-semibold text-white" style={{ background: accent }}>
        {title}
      </div>
      <div className="space-y-[4cqw] p-[7cqw] text-[7cqw]">
        {rows.slice(0, 4).map((r, i) => (
          <div key={r} className="flex items-center gap-[5cqw]">
            <span className="h-[14cqw] w-[14cqw] shrink-0 rounded-[4cqw]" style={{ background: `color-mix(in srgb, ${accent} ${18 + i * 12}%, white)` }} />
            {r}
          </div>
        ))}
      </div>
      {kind === "store" ? (
        <p className="mx-[7cqw] rounded-[4cqw] py-[5cqw] text-center text-[7cqw] font-semibold text-white" style={{ background: accent }}>
          View cart
        </p>
      ) : (
        <div className="mx-[7cqw] flex min-h-0 flex-1 items-end gap-[3cqw] rounded-[5cqw] bg-mist px-[5cqw] pt-[6cqw]">
          {system.chart.map((v, i) => (
            <span key={i} className="flex-1 rounded-t-[2cqw]" style={{ height: `${(v / max) * 100}%`, background: accent, opacity: v === max ? 1 : 0.32 }} />
          ))}
        </div>
      )}
      <div className="mt-auto flex shrink-0 justify-around px-[7cqw] pb-[7cqw] pt-[6cqw]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-[7cqw] w-[7cqw] rounded-[2.4cqw]" style={{ background: i === 0 ? accent : "#d5dcea" }} />
        ))}
      </div>
      </div>
    </div>
  );
}
