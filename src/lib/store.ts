import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import type { Row } from "@libsql/client";
import { all, one } from "./db";
import { SITE_CONFIG } from "./site-config";
import type { Banner, Category, Faq, Logo, Person, Product, Project, Review, Service, Slide } from "./store-types";

const str = (v: unknown) => (v == null ? "" : String(v));
const lines = (v: unknown) => str(v).split("\n").map((l) => l.trim()).filter(Boolean);

/** "Colour: Red | Blue +500" becomes a choice list, with the extra price in taka. */
export function parseOptions(value: unknown): Product["options"] {
  return lines(value).flatMap((line) => {
    const at = line.indexOf(":");
    if (at < 1) return [];
    const choices = line
      .slice(at + 1)
      .split("|")
      .map((c) => c.trim())
      .filter(Boolean)
      .map((c) => {
        const extra = c.match(/^(.*\S)\s*\+(\d+)$/);
        return extra ? { label: extra[1], add: Number(extra[2]) } : { label: c, add: 0 };
      });
    return choices.length ? [{ name: line.slice(0, at).trim(), choices }] : [];
  });
}

const toProduct = (r: Row): Product => ({
  id: Number(r.id),
  slug: str(r.slug),
  name: str(r.name),
  category: str(r.category),
  summary: str(r.summary),
  description: str(r.description),
  features: lines(r.features),
  options: parseOptions(r.options),
  price: r.price == null ? null : Number(r.price),
  oldPrice: r.old_price == null ? null : Number(r.old_price),
  badge: str(r.badge),
  preview: str(r.preview),
  image: str(r.image),
  demoUrl: str(r.demo_url),
  featured: Boolean(r.featured),
});

const toProject = (r: Row): Project => ({
  slug: str(r.slug),
  title: str(r.title),
  summary: str(r.summary),
  body: str(r.body),
  image: str(r.image),
  url: str(r.url),
});

/** Every reader waits for a request, so the shop always shows what the admin last saved. */
export const getProducts = cache(async () => {
  await connection();
  return (await all("SELECT * FROM products WHERE published = 1 ORDER BY sort, id")).map(toProduct);
});

export const getProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);

export const getProjects = cache(async () => {
  await connection();
  return (await all("SELECT * FROM projects WHERE published = 1 ORDER BY sort, id")).map(toProject);
});

export const getReviews = cache(async (): Promise<Review[]> => {
  await connection();
  return (await all("SELECT * FROM reviews WHERE published = 1 ORDER BY sort, id")).map((r) => ({
    id: Number(r.id),
    name: str(r.name),
    role: str(r.role),
    quote: str(r.quote),
    image: str(r.image),
  }));
});

const published = async (table: "categories" | "slides" | "services" | "faqs" | "team" | "logos" | "banners") => {
  await connection();
  return all(`SELECT * FROM ${table} WHERE published = 1 ORDER BY sort, id`);
};

export const getCategories = cache(async (): Promise<Category[]> =>
  (await published("categories")).map((r) => ({
    slug: str(r.slug),
    name: str(r.name),
    menu: str(r.menu) || str(r.name),
    summary: str(r.summary),
    icon: str(r.icon),
  }))
);

export const getSlides = cache(async (): Promise<Slide[]> =>
  (await published("slides")).map((r) => ({
    id: Number(r.id),
    tab: str(r.tab),
    title: str(r.title),
    summary: str(r.summary),
    price: r.price == null ? null : Number(r.price),
    button: str(r.button),
    link: str(r.link),
    theme: str(r.theme),
    art: str(r.art),
    image: str(r.image),
  }))
);

export const getServices = cache(async (): Promise<Service[]> =>
  (await published("services")).map((r) => ({
    slug: str(r.slug),
    title: str(r.title),
    summary: str(r.summary),
    includes: lines(r.includes),
    estimate: str(r.estimate),
    scene: Number(r.scene),
  }))
);

export const getFaqs = cache(async (): Promise<Faq[]> =>
  (await published("faqs")).map((r) => ({ id: Number(r.id), question: str(r.question), answer: str(r.answer) }))
);

export const getTeam = cache(async (): Promise<Person[]> =>
  (await published("team")).map((r) => ({ id: Number(r.id), name: str(r.name), role: str(r.role), bio: str(r.bio), image: str(r.image), portfolio: str(r.portfolio), github: str(r.github) }))
);

export const getBanners = cache(async (): Promise<Banner[]> =>
  (await published("banners")).map((r) => ({
    id: Number(r.id),
    layout: str(r.layout),
    title: str(r.title),
    summary: str(r.summary),
    button: str(r.button) || "View details",
    link: str(r.link) || "/products",
    image: str(r.image),
  }))
);

/** A logo appears on the site once it has a picture. */
export const getLogos = cache(async (): Promise<Logo[]> =>
  (await published("logos")).map((r) => ({ id: Number(r.id), name: str(r.name), image: str(r.image) })).filter((l) => l.image)
);

export const SETTING_DEFAULTS = {
  announcement: "New: a restaurant system with a live kitchen screen.",
  announcementLabel: "See the restaurant system",
  announcementLink: "/products/restaurant-management-system",
  email: SITE_CONFIG.contactEmail,
  location: SITE_CONFIG.officeLocation,
  whatsapp: SITE_CONFIG.whatsappNumber,
  facebook: "",
  linkedin: "",
  intro: "2+ years building software, with 15+ projects completed for 10+ clients.",
};
export type Settings = typeof SETTING_DEFAULTS;

export const getSettings = cache(async (): Promise<Settings> => {
  await connection();
  const saved = Object.fromEntries((await all("SELECT key, value FROM settings")).map((r) => [str(r.key), str(r.value)]));
  return { ...SETTING_DEFAULTS, ...saved };
});

export const getMedia = async (id: string) => (await one("SELECT data FROM media WHERE id = ?", [id]))?.data;
