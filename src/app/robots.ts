import type { MetadataRoute } from "next";

/** /robots.txt: everything is public except the dashboard and its API. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/"] },
    sitemap: "https://oussdsgn.vercel.app/sitemap.xml",
  };
}
