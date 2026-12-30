import type { Metadata } from "next";
import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { CategoryTabs } from "@/components/store/CategoryTabs";
import { PageHead } from "@/components/store/PageHead";
import { ProductCard } from "@/components/store/ProductCard";
import { RiseList } from "@/components/store/RiseList";
import { SearchBox } from "@/components/store/SearchBox";
import { SortSelect } from "@/components/store/SortSelect";
import { ButtonLink } from "@/components/ui/Button";
import { getCategories, getProducts } from "@/lib/store";
import { cn } from "@/lib/utils";

interface Query {
  category?: string;
  q?: string;
  sort?: string;
  view?: string;
}

const SORTS = [
  { id: "", label: "Featured" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
  { id: "name", label: "Name" },
];

function link(query: Query, change: Query) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...query, ...change })) if (value) params.set(key, value);
  const text = params.toString();
  return text ? `/products?${text}` : "/products";
}

async function readQuery(searchParams: Promise<Record<string, string | string[] | undefined>>): Promise<Query> {
  const raw = await searchParams;
  const get = (key: string) => (typeof raw[key] === "string" ? raw[key].trim().slice(0, 100) : "");
  return { category: get("category"), q: get("q"), sort: get("sort"), view: get("view") };
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { category } = await readQuery(searchParams);
  const current = (await getCategories()).find((c) => c.slug === category);
  return {
    title: current?.name ?? "All products",
    description: current?.summary ?? "Management systems, online stores, websites and add-ons for businesses in Bangladesh.",
    alternates: { canonical: link({}, { category: current?.slug }) },
  };
}

export default async function ProductsPage({ searchParams }: Props) {
  const query = await readQuery(searchParams);
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === query.category);
  const words = (query.q ?? "").toLowerCase().split(/\s+/).filter(Boolean);

  const products = (await getProducts()).filter((p) => {
    if (category && p.category !== category.slug) return false;
    const text = [p.name, p.summary, p.category, ...p.features].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  });
  // Items without a price go last in both directions.
  if (query.sort === "low") products.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (query.sort === "high") products.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  if (query.sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));

  const isList = query.view === "list";
  const viewButton = (isActive: boolean) => cn("grid h-9 w-11 place-items-center rounded-full transition-colors", isActive ? "bg-paper text-brand shadow-[0_1px_4px_rgb(11_29_75/0.16)]" : "text-ink-3 hover:text-ink");

  return (
    <>
      <PageHead title={query.q ? `Results for “${query.q}”` : (category?.name ?? "All products")} count={products.length} crumbs={category || query.q ? [{ label: "Products", href: "/products" }] : []} />
      <div className="site-container pb-24 pt-5 md:pt-[34px]">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-6">
          <CategoryTabs
            tabs={[
              { label: "All", href: link(query, { category: "" }), icon: "", isActive: !category },
              ...categories.map((c) => ({ label: c.name, href: link(query, { category: c.slug }), icon: c.icon || "dashboard", isActive: c.slug === category?.slug })),
            ]}
          />
          <div className="flex items-center gap-2 lg:pt-1">
            <SortSelect value={link(query, {})} options={SORTS.map((s) => ({ label: s.label, href: link(query, { sort: s.id }) }))} />
            <div className="flex shrink-0 rounded-full bg-mist p-1">
              <Link href={link(query, { view: "" })} scroll={false} aria-label="Grid view" aria-current={!isList} className={viewButton(!isList)}>
                <LayoutGrid size={18} />
              </Link>
              <Link href={link(query, { view: "list" })} scroll={false} aria-label="List view" aria-current={isList} className={viewButton(isList)}>
                <List size={18} />
              </Link>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl bg-mist px-6 py-14 text-center">
            <h2 className="text-2xl">Nothing matches that yet</h2>
            <p className="mx-auto mt-2 max-w-md">Try another word, or tell us what you need. We build things that are not on this list too.</p>
            <SearchBox initial={query.q} className="mx-auto mt-6 max-w-sm [&_input]:bg-white" />
            <ButtonLink href="/contact" className="mt-4">
              Tell us what you need
            </ButtonLink>
          </div>
        ) : (
          <RiseList className={isList ? "space-y-4 sm:space-y-6" : cn("grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3", products.length !== 6 && "lg:grid-cols-4")}>
            {products.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} layout={isList ? "list" : "grid"} />
              </li>
            ))}
          </RiseList>
        )}
      </div>
    </>
  );
}
