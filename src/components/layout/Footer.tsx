import Link from "next/link";
import { getCategories, getServices, getSettings } from "@/lib/store";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScreenWall } from "@/components/home/WallBanner";
import { Logo } from "./Logo";

const COMPANY = [
  { label: "About us", href: "/about" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Price estimate", href: "/services#estimator" },
  { label: "Contact us", href: "/contact" },
];

export async function Footer() {
  const [settings, categories, services] = await Promise.all([getSettings(), getCategories(), getServices()]);
  const columns = [
    { title: "Products", links: categories.map((c) => ({ label: c.name, href: `/products?category=${c.slug}` })) },
    { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services#service-${s.slug}` })) },
    { title: "Company", links: COMPANY },
  ];
  const social = [
    { label: "Facebook", href: settings.facebook },
    { label: "LinkedIn", href: settings.linkedin },
  ].filter((s) => s.href);

  return (
    <footer className="on-ink relative -mt-10 overflow-hidden bg-[radial-gradient(circle_at_80%_0%,#12265c,#040a1e_55%)] pb-16 pt-10 font-medium text-[#c3cce4] xl:pb-0">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[60%] opacity-35 [mask-image:linear-gradient(to_right,transparent,#000_45%),linear-gradient(#000_30%,transparent_85%)] [mask-composite:intersect] lg:block">
        <ScreenWall isSlow className="footer-wall h-full w-full" />
      </div>
      <div className="site-container relative pb-10 pt-16">
        <Logo inverted />
        <p className="mt-4 max-w-md">{SITE_CONFIG.tagline}</p>
        <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={`mailto:${settings.email}`} className="font-semibold text-white hover:underline">
            {settings.email}
          </a>
          {social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
              {s.label}
            </a>
          ))}
        </p>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-2 text-base text-white">{column.title}</h2>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href} className="block py-1.5 transition-colors hover:text-white">
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
          <div>
            <h2 className="mb-2 text-base text-white">Dhaka, Bangladesh</h2>
            <p className="py-1.5">{settings.location}</p>
            {settings.whatsapp && <p className="py-1.5">WhatsApp: +{settings.whatsapp}</p>}
          </div>
        </div>
        <p className="mt-14 border-t border-white/15 pt-6">
          © {new Date().getFullYear()} {SITE_CONFIG.brandName}
        </p>
      </div>
    </footer>
  );
}
