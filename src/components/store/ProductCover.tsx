import Image from "next/image";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { CoverArt } from "./MiniScreen";

export function ProductCover({ product, className }: { product: Pick<Product, "name" | "image" | "preview" | "badge">; className?: string }) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-[14px] bg-mist", className)}>
      {product.image ? (
        <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
      ) : (
        <CoverArt preview={product.preview} name={product.name} />
      )}
      {product.badge && (
        <span className="absolute left-3 top-3 rounded-md bg-ink px-2.5 py-1 text-[0.85rem] font-semibold text-white">{product.badge}</span>
      )}
    </div>
  );
}
