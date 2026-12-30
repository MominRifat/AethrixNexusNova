import type { MetadataRoute } from "next";
import { getCategories, getProducts, getProjects } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aethrixnexusnova.vercel.app";
  const [categories, products, projects] = await Promise.all([getCategories(), getProducts(), getProjects()]);
  return [
    "/",
    "/products",
    ...categories.map((c) => `/products?category=${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    "/services",
    "/case-studies",
    ...projects.map((p) => `/case-studies/${p.slug}`),
    "/about",
    "/contact",
  ].map((path) => ({ url: `${baseUrl}${path}` }));
}
