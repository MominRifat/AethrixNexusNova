import { ProductCard } from "@/components/store/ProductCard";
import { RiseList } from "@/components/store/RiseList";
import { SectionHead } from "@/components/store/SectionHead";
import type { Product } from "@/lib/store-types";
import { cn } from "@/lib/utils";

/** Two rows: of four, or of three when that fills them. */
export function ProductGrid({ title, products, href }: { title: string; products: Product[]; href?: string }) {
  if (products.length === 0) return null;
  const shown = products.slice(0, 8);
  const isThree = shown.length % 4 !== 0 && shown.length % 3 === 0;
  return (
    <section aria-label={title} className="site-container">
      <SectionHead title={title} href={href} />
      <RiseList className={cn("grid grid-cols-2 gap-x-4 gap-y-8 lg:gap-x-6", isThree ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
        {shown.map((p) => (
          <li key={p.slug}><ProductCard product={p} /></li>
        ))}
      </RiseList>
    </section>
  );
}
