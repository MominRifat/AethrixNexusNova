import Image from "next/image";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { Laptop, Phone } from "./Devices";
import { CoverArt, MiniScreen, PhoneScreen, accentOf } from "./MiniScreen";

export type GalleryView = "photo" | "overview" | "computer" | "phone" | "icon";

export const VIEW_LABELS: Record<GalleryView, string> = {
  photo: "Picture",
  overview: "Overview",
  computer: "On a computer",
  phone: "On a phone",
  icon: "Picture",
};

export function viewsOf({ image, preview }: Pick<Product, "image" | "preview">): GalleryView[] {
  const drawn: GalleryView[] = preview.startsWith("icon:") ? (image ? [] : ["icon"]) : ["overview", "computer", "phone"];
  return image ? ["photo", ...drawn] : drawn;
}

const tint = (preview: string) => ({
  background: `radial-gradient(circle at 70% 15%, white, color-mix(in srgb, ${accentOf(preview)} 20%, white) 75%)`,
});

/** One picture of a product, scaled to fit whatever box it is put in, so nothing is cut off. */
export function GalleryArt({ product, view }: { product: Product; view: GalleryView }) {
  const { preview } = product;
  if (view === "photo") {
    return (
      <div className="relative h-full bg-mist">
        <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="object-contain" />
      </div>
    );
  }
  if (view === "icon") return <CoverArt preview={preview} name={product.name} />;
  return (
    <div className="h-full [container-type:size]" style={tint(preview)}>
      <div className="grid h-full place-items-center">
        {view === "overview" && (
          <div className="relative w-[min(90cqw,132cqh)] pb-[3cqmin] pr-[5cqmin] sm:w-[min(80cqw,132cqh)]">
            <Laptop preview={preview} className="mx-[4%]" />
            <div className="absolute bottom-0 right-0 aspect-[1/2.05] w-[23%] overflow-hidden rounded-[3cqmin] border-[0.8cqmin] border-[#07090f] bg-white shadow-[0_18px_36px_-10px_rgb(11_29_75/0.6)]">
              <PhoneScreen preview={preview} />
            </div>
          </div>
        )}
        {view === "computer" && <Laptop preview={preview} className="w-[min(82cqw,138cqh)]" />}
        {view === "phone" && <Phone preview={preview} className="h-[88cqh]" />}
      </div>
    </div>
  );
}

/** The small picture that picks a view. */
export function GalleryThumb({ product, view }: { product: Product; view: GalleryView }) {
  const { preview } = product;
  if (view === "photo" || view === "icon") return <GalleryArt product={product} view={view} />;
  return (
    <div className="grid h-full place-items-center" style={tint(preview)}>
      {view === "phone" ? (
        <div className="h-[84%] w-[42%] overflow-hidden rounded-[5px] border-[1.5px] border-ink bg-white">
          <PhoneScreen preview={preview} />
        </div>
      ) : (
        <div className="relative w-[84%]">
          <MiniScreen preview={preview} className="aspect-[16/10] rounded-[4px] border-[1.5px] border-ink" />
          <span className={cn("absolute -bottom-2 -right-1 h-8 w-4 overflow-hidden rounded-[3px] border-[1.5px] border-ink bg-white", view === "computer" && "hidden")}>
            <PhoneScreen preview={preview} />
          </span>
        </div>
      )}
    </div>
  );
}
