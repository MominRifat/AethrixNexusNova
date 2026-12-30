import { Announcement } from "@/components/layout/Announcement";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { MenuItem } from "@/components/layout/NavMenu";
import { PageProgress } from "@/components/layout/PageProgress";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { whatsappLink } from "@/lib/site-config";
import { getCategories, getProducts, getServices, getSettings } from "@/lib/store";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [products, categories, services, settings] = await Promise.all([getProducts(), getCategories(), getServices(), getSettings()]);
  const items: MenuItem[] = categories.map((c) => ({
    label: c.menu,
    href: `/products?category=${c.slug}`,
    categories: [c.slug],
    products: products
      .filter((p) => p.category === c.slug)
      .slice(0, 6)
      .map(({ slug, name, image, preview, badge }) => ({ slug, name, image, preview, badge })),
  }));
  // Three categories fit beside the other links. The rest share one menu after Services.
  const rest = categories.slice(3);
  const menu: MenuItem[] = [
    ...items.slice(0, 3),
    { label: "Services", href: "/services", links: services.map((s) => ({ label: s.title, href: `/services#service-${s.slug}` })) },
    {
      label: "More",
      href: "/products",
      isGroup: true,
      categories: rest.map((c) => c.slug),
      links: [...rest.map((c) => ({ label: c.name, href: `/products?category=${c.slug}` })), { label: "All products", href: "/products" }],
    },
    { label: "Case studies", href: "/case-studies" },
  ];
  const productCategories = Object.fromEntries(products.map((p) => [p.slug, p.category]));

  return (
    <SmoothScrollProvider>
      <PageProgress />
      <Announcement message={settings.announcement} label={settings.announcementLabel} href={settings.announcementLink} />
      <Header menu={menu} productCategories={productCategories} />
      <main id="main-content" className="relative z-[1] overflow-clip rounded-b-[40px] bg-paper">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <ScrollToTop whatsapp={whatsappLink(settings.whatsapp)} />
    </SmoothScrollProvider>
  );
}
