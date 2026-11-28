import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/citydal-test"],
    },
    sitemap: "https://aashour.com/sitemap.xml",
    host: "https://aashour.com",
  };
}
