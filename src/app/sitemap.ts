import type { MetadataRoute } from "next";
import { articles, products, projects } from "@/data/site";

const SITE = "https://oussdsgn.vercel.app";

/** /sitemap.xml: every public page, so search engines find the case studies and articles. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${SITE}${path}`, priority });
  return [
    page("/", 1),
    page("/projects", 0.9),
    page("/experiments", 0.6),
    page("/journal", 0.7),
    page("/store", 0.6),
    page("/about", 0.8),
    page("/contact", 0.5),
    ...projects.map((p) => page(`/projects/${p.slug}`, 0.8)),
    ...articles.map((a) => page(`/journal/${a.slug}`, 0.6)),
    ...products.map((p) => page(`/store/${p.slug}`, 0.5)),
  ];
}
