import Link from "next/link";
import { Code, LifeBuoy, Wallet } from "lucide-react";
import { ClientQuotes } from "@/components/home/ClientQuotes";
import { CustomerCards } from "@/components/home/CustomerCards";
import { Globe } from "@/components/home/Globe";
import { HomeBanner } from "@/components/home/HomeBanner";
import { Newsletter } from "@/components/home/Newsletter";
import { PlayOnView } from "@/components/home/PlayOnView";
import { ProductGrid } from "@/components/home/ProductGrid";
import { TabbedRail } from "@/components/home/TabbedRail";
import { Tiles } from "@/components/home/Tiles";
import { Faq } from "@/components/sections/Faq/Faq";
import { Team } from "@/components/sections/Team/Team";
import { CategoryIcon } from "@/components/store/CategoryIcon";
import { HeroSlider } from "@/components/store/HeroSlider";
import { IndustryFinder } from "@/components/store/IndustryFinder";
import { LogoStrip } from "@/components/store/LogoStrip";
import { ProductRail } from "@/components/store/ProductRail";
import { StoresWeBuilt } from "@/components/store/StoresWeBuilt";
import { getBanners, getCategories, getProducts, getProjects, getReviews, getSettings, getSlides } from "@/lib/store";

const PROOF = [
  { Icon: Code, title: "Source code", text: "Yours when we finish" },
  { Icon: Wallet, title: "bKash and Nagad", text: "Ready for your store" },
  { Icon: LifeBuoy, title: "Support", text: "Help after launch" },
];

export default async function HomePage() {
  const [slides, categories, products, projects, reviews, settings, banners] = await Promise.all([
    getSlides(),
    getCategories(),
    getProducts(),
    getProjects(),
    getReviews(),
    getSettings(),
    getBanners(),
  ]);
  const featured = products.filter((p) => p.featured);
  const newest = [...products].sort((a, b) => b.id - a.id);
  const from = (...slugs: string[]) => products.filter((p) => slugs.includes(p.category));
  const only = (...slugs: string[]) => categories.filter((c) => slugs.includes(c.slug));
  const nameOf = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? "";
  const shared = { banners, products };

  return (
    <>
      <h1 className="sr-only">Aethrix Nexus Nova: e-commerce, management systems and software in Dhaka</h1>
      <PlayOnView />
      <div className="stack">
        {slides.length > 0 && <HeroSlider slides={slides} />}

        <section aria-label="Who we are" className="site-container flex flex-col items-center justify-between gap-x-12 gap-y-6 lg:flex-row">
          <p className="max-w-[509px] text-center text-[17px] font-medium leading-[25.5px] text-ink lg:text-left">{settings.intro}</p>
          <ul className="flex flex-col gap-x-9 gap-y-4 sm:flex-row">
            {PROOF.map(({ Icon, title, text }) => (
              <li key={title} className="flex items-center gap-3">
                <Icon size={28} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-brand" />
                <span className="text-[13px] leading-[18px] text-ink-3">
                  <strong className="block text-[15px] font-semibold leading-5 text-ink">{title}</strong>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <ProductRail title="New products" products={newest} href="/products" />
        <LogoStrip />
        <ClientQuotes reviews={reviews} />
        <IndustryFinder products={products.filter((p) => !p.image)} />
        <Globe />
        <ProductGrid title="Featured products" products={featured} />
        <HomeBanner layout="studio" {...shared} />
        <ProductRail title="Systems for your business" products={from("systems", "academic", "add-ons")} href="/products?category=systems" />
        <HomeBanner layout="layers" {...shared} />

        {categories.length > 0 && (
          <section aria-label="Shop by category" className="site-container">
            <h2 className="section-title">Shop by category</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 lg:mt-7 lg:grid-cols-4 lg:gap-6">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="group flex h-full flex-col gap-3 rounded-[14px] border border-line p-[11px] text-sm font-semibold leading-5 text-ink transition-colors hover:border-brand hover:text-brand lg:h-20 lg:flex-row lg:items-center lg:text-[15px]">
                    <span className="grid h-14 w-[84px] shrink-0 place-items-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <CategoryIcon name={c.icon} size={26} />
                    </span>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <HomeBanner layout="split" {...shared} />
        <TabbedRail title="Stores, websites and add-ons" categories={only("stores", "websites", "add-ons")} products={products} hasPanel />
        <div className="site-container"><Tiles {...shared} /></div>
        <ProductGrid title="Everything we sell" products={products} href="/products" />
        <HomeBanner layout="wall" {...shared} />
        <ProductRail title="Stores and websites" products={from("stores", "websites", "add-ons")} href="/products?category=stores" />
        <HomeBanner layout="chat" {...shared} />
        <ProductRail title="Add an assistant to these" products={from("stores", "websites", "academic", "systems")} href="/products" />
        <HomeBanner layout="switch" {...shared} />
        <StoresWeBuilt projects={projects.filter((p) => p.image && p.url)} />
        <TabbedRail title="Browse by category" categories={categories} products={products} />
        <HomeBanner layout="app" {...shared} />
        <CustomerCards reviews={reviews} />
        <Faq />
        <Team />
        <HomeBanner layout="shelf" {...shared} />
        <Newsletter products={newest.slice(0, 3).map((product) => ({ product, category: nameOf(product.category) }))} />
      </div>
    </>
  );
}
