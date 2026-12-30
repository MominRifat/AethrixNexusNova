import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, MessageCircle } from "lucide-react";
import { BuyBox } from "@/components/store/BuyBox";
import { Gallery } from "@/components/store/Gallery";
import { ProductRail } from "@/components/store/ProductRail";
import { RichText } from "@/components/store/RichText";
import { getCategories, getProduct, getProducts } from "@/lib/store";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return { title: product.name, description: product.summary, alternates: { canonical: `/products/${product.slug}` } };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const category = (await getCategories()).find((c) => c.slug === product.category);
  const others = (await getProducts()).filter((p) => p.category === product.category && p.slug !== product.slug);

  return (
    <>
      <div className="site-container pt-7">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.95rem]">
            {[{ label: "Home", href: "/" }, { label: category?.name ?? "Products", href: `/products?category=${product.category}` }].map((c) => (
              <li key={c.href} className="flex items-center gap-2">
                <Link href={c.href} className="hover:text-brand hover:underline">
                  {c.label}
                </Link>
                <ChevronRight size={14} aria-hidden="true" className="text-ink-3" />
              </li>
            ))}
            <li aria-current="page" className="font-medium text-ink">
              {product.name}
            </li>
          </ol>
        </nav>
        <div className="mt-6 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.45fr_1fr]">
          <Gallery product={product} />
          <div>
            <h1 className="text-[1.75rem] leading-tight">{product.name}</h1>
            <p className="mt-3 text-[1.08rem]">{product.summary}</p>
            <BuyBox product={product} />
            <Link href="/contact" className="group mt-6 flex items-center gap-4 rounded-xl border border-line p-4 transition-colors hover:border-brand">
              <MessageCircle size={24} aria-hidden="true" className="shrink-0 text-brand" />
              <span className="flex-1">
                <span className="block font-semibold text-ink">Not sure it fits your business?</span>
                Ask the people who build it.
              </span>
              <ArrowRight size={18} aria-hidden="true" className="text-brand transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-x-14 gap-y-10 border-t border-line pt-12 lg:grid-cols-[1.45fr_1fr]">
          <section aria-label="Description">
            <h2 className="section-title mb-5">About this product</h2>
            <RichText text={product.description} />
          </section>
          {product.features.length > 0 && (
            <section aria-label="What is included" className="self-start rounded-2xl bg-mist p-7">
              <h2 className="text-xl">What is included</h2>
              <ul className="mt-4 space-y-3">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 text-ink">
                    <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" /> {f}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      {others.length > 0 ? <ProductRail title={`More ${category?.name.toLowerCase() ?? "products"}`} products={others} href={`/products?category=${product.category}`} /> : <div className="h-20" />}
    </>
  );
}
