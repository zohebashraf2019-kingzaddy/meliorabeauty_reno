import type { MetadataRoute } from "next";
import { categories } from "@/data/services";
import { site, promotion } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/results", "/shop", "/gift-cards", "/new-clients", "/contact", "/policies", "/privacy", "/terms"];
  if (promotion.enabled) pages.push("/promotions");
  return [
    ...pages.map((p) => ({ url: site.url + p, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${site.url}/services/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
