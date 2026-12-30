import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { BuyBox } from "@/components/store/BuyBox";
import { Gallery } from "@/components/store/Gallery";
import { Breadcrumb } from "@/components/store/PageHead";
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
  // The same category first, then the rest, so the row at the bottom is never nearly empty.
  const rest = (await getProducts()).filter((p) => p.slug !== product.slug);
  const others = [...rest.filter((p) => p.category === product.category), ...rest.filter((p) => p.category !== product.category)].slice(0, 8);

  // The summary is already at the top, so the text below does not repeat it.
  const about = product.description.replace(product.summary, "").trim();

  return (
    <>
      <div className="site-container pt-7">
        <Breadcrumb title={product.name} crumbs={[{ label: category?.name ?? "Products", href: `/products?category=${product.category}` }]} />
        <div className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div>
            <Gallery product={product} />
          </div>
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
            {product.features.length > 0 && (
              <section aria-label="What is included" className="mt-8 rounded-2xl bg-mist p-6">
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
            {about && (
              <section aria-label="Description" className="mt-8">
                <h2 className="mb-4 text-xl">About this product</h2>
                <RichText text={about} />
              </section>
            )}
          </div>
        </div>
      </div>
      <div className="pb-20 pt-14 lg:pt-20">
        <ProductRail title="More products" products={others} href="/products" />
      </div>
    </>
  );
}
