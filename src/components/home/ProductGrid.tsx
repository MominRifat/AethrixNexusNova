import { ProductCard } from "@/components/store/ProductCard";
import { RiseList } from "@/components/store/RiseList";
import { SectionHead } from "@/components/store/SectionHead";
import type { Product } from "@/lib/store-types";

/** Two rows of four. */
export function ProductGrid({ title, products, href }: { title: string; products: Product[]; href?: string }) {
  if (products.length === 0) return null;
  return (
    <section aria-label={title} className="site-container">
      <SectionHead title={title} href={href} />
      <RiseList className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
        {products.slice(0, 8).map((p) => (
          <li key={p.slug}><ProductCard product={p} /></li>
        ))}
      </RiseList>
    </section>
  );
}
