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
    <article className={cn("group relative flex min-w-0", isList ? "items-start gap-4 border-b border-line pb-4 sm:items-center sm:gap-5 sm:pb-6" : "h-full flex-col")}>
      <Tilt className={cn("transition-transform duration-200 ease-out", isList && "w-[112px] shrink-0 sm:w-52")}>
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <ProductCover product={product} />
        </Link>
      </Tilt>
      <div className={cn("flex min-w-0 flex-1 flex-col", !isList && "pt-3.5")}>
        <h3 className={cn("text-[15px] leading-[21px] tracking-normal sm:text-base sm:leading-[22.4px]", isList ? "line-clamp-2" : "truncate")}>
          <Link href={href} title={product.name} className="after:absolute after:inset-0 after:z-[1] group-hover:text-brand">
            {product.name}
          </Link>
        </h3>
        {isList && <p className="mt-1 line-clamp-2 max-w-xl text-[15px] leading-snug sm:mt-1.5 sm:text-base">{product.summary}</p>}
        <Price price={product.price} oldPrice={product.oldPrice} className="mt-1 min-h-[30px] max-sm:text-[19px] sm:mt-1.5" />
        <div className={cn("relative z-[2] flex gap-2 pt-1.5 max-sm:flex-wrap", isList ? "max-w-sm" : "mt-auto")}>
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
