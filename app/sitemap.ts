import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { categories } from "@/data/menu";
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/menu", "/menu/categories", "/about", "/contact", "/legals", "/legals/privacy", "/legals/terms", "/legals/refund-cancellation"];
  const dynamicPaths = categories.flatMap((category) => [`/menu/${category.slug}`, ...category.items.map((item) => `/menu/${category.slug}/${item.slug}`)]);
  return [...staticPaths, ...dynamicPaths].map((path) => ({ url: `${SITE.url}${path}`, lastModified: new Date(), changeFrequency: path.startsWith("/menu") ? "weekly" as const : "monthly" as const, priority: path === "" ? 1 : path.startsWith("/menu") ? 0.8 : 0.5 }));
}
