import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";
import { Price } from "./Price";
import { ProductCover } from "./ProductCover";
import { Tilt } from "./Tilt";

export function ProductCard({ product, layout = "grid" }: { product: Product; layout?: "grid" | "list" }) {
  const isList = layout === "list";
  const href = `/products/${product.slug}`;
  return (
    <article className={cn("group flex min-w-0", isList ? "flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-center" : "h-full flex-col")}>
      <Tilt className={cn("transition-transform duration-200 ease-out", isList && "sm:w-52 sm:shrink-0")}>
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <ProductCover product={product} />
        </Link>
      </Tilt>
      <div className={cn("flex flex-1 flex-col", !isList && "pt-3.5")}>
        <h3 className="line-clamp-2 min-h-[45px] text-base leading-[22.4px] tracking-normal">
          <Link href={href} className="hover:text-brand">
            {product.name}
          </Link>
        </h3>
        {isList && <p className="mt-1.5 max-w-xl">{product.summary}</p>}
        <Price price={product.price} oldPrice={product.oldPrice} className="mt-1.5 min-h-[30px]" />
        <div className={cn("flex gap-2 pt-1.5", isList ? "max-w-sm" : "mt-auto")}>
          {product.demoUrl && (
            <ButtonLink href={product.demoUrl} target="_blank" rel="noopener noreferrer" variant="line" className="flex-1 px-2 text-sm">
              <ExternalLink size={16} aria-hidden="true" /> Live demo
            </ButtonLink>
          )}
          <ButtonLink href={href} aria-label={`View details: ${product.name}`} className="flex-1 px-2 text-sm">
            View details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
