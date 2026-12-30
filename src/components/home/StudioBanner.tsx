import { Box, FileText, GalleryHorizontal, Inbox, MousePointer2, ShoppingBag, Tags, Users } from "lucide-react";
import { MiniScreen, accentOf } from "@/components/store/MiniScreen";
import { taka, type Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { BannerActions, BannerTitle, bannerBox, type BannerProps } from "./BannerParts";

const MENU = [
  { Icon: Box, label: "Products" },
  { Icon: ShoppingBag, label: "Orders" },
  { Icon: Inbox, label: "Messages" },
  { Icon: Tags, label: "Categories" },
  { Icon: GalleryHorizontal, label: "Home slider" },
  { Icon: FileText, label: "Case studies" },
  { Icon: Users, label: "Team" },
];

/** Dark banner with the admin panel, filled with the real products of this shop. */
export function StudioBanner({ banner, product, products }: BannerProps & { products: Product[] }) {
  const edited = products[0];
  return (
    <section data-play="" aria-label={banner.title} className={cn(bannerBox, "on-ink flex h-[560px] flex-col bg-[radial-gradient(circle_at_50%_0%,#2b3147,#14161f_65%)] text-white lg:h-[757px]")}>
      <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-7 lg:h-[124px] lg:px-[46px] lg:py-0">
        <BannerTitle banner={banner} />
        <BannerActions banner={banner} product={product} isDark />
      </div>
      <div aria-hidden="true" className="in in-rise relative mx-5 grid min-h-0 flex-1 overflow-hidden rounded-t-[14px] bg-mist text-ink lg:mx-[46px] lg:grid-cols-[220px_1fr_330px]">
        <ul className="hidden space-y-1 bg-ink p-4 text-[15px] font-medium text-[#d3def5] lg:block">
          {MENU.map(({ Icon, label }, i) => (
            <li key={label} className={cn("flex h-11 items-center gap-3 rounded-[10px] px-3.5", i === 0 && "bg-white text-ink")}>
              <Icon size={18} /> {label}
            </li>
          ))}
        </ul>
        <div className="min-w-0 p-5 lg:p-7">
          <p className="text-2xl font-semibold">Products</p>
          <ul className="mt-4 overflow-hidden rounded-xl border border-line bg-white">
            {products.slice(0, 7).map((p, i) => (
              <li key={p.slug} className={cn("flex items-center gap-4 border-b border-line px-4 py-3 last:border-0", i === 0 && "bg-brand-soft")}>
                <span className="h-11 w-14 shrink-0 rounded-md" style={{ background: `color-mix(in srgb, ${accentOf(p.preview)} 35%, white)` }} />
                <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{p.name}</span>
                <span className="text-[15px] text-ink-3">{p.price === null ? "To quote" : taka(p.price)}</span>
                <span className="hidden text-sm font-medium text-ok sm:block">On the site</span>
              </li>
            ))}
          </ul>
        </div>
        {edited && (
          <div className="hidden border-l border-line bg-white p-6 text-[15px] lg:block">
            <p className="text-lg font-semibold">Edit product</p>
            <MiniScreen preview={edited.preview.startsWith("icon") ? "system:pos" : edited.preview} className="mt-4 aspect-[16/10] rounded-lg border border-line" />
            <p className="mt-5 text-sm text-ink-3">Name</p>
            <p className="mt-1 truncate rounded-lg border border-line px-3 py-2.5 font-medium">{edited.name}</p>
            <p className="mt-4 text-sm text-ink-3">Price in taka</p>
            <p className="mt-1 rounded-lg border-2 border-brand px-3 py-2.5 font-medium">
              <span className="studio-type loop inline-block">{edited.price?.toLocaleString("en-US")}</span>
              <span className="caret ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-brand" />
            </p>
            <p className="studio-save loop mt-5 rounded-[10px] bg-brand py-3 text-center font-semibold text-white">Save</p>
          </div>
        )}
        <MousePointer2 size={26} className="studio-cursor loop absolute hidden fill-ink text-white lg:block" />
      </div>
    </section>
  );
}
