import type { MetadataRoute } from "next";
import { getAllCaseStudies } from "@/lib/case-studies";

const BASE = "https://aashour.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Top-level public pages.
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/marketplace`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/cv`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  // Listed markdown case studies, one URL each at their canonical /case-studies
  // path. getAllCaseStudies() returns every study, so unlisted ones are dropped.
  const caseStudies: MetadataRoute.Sitemap = getAllCaseStudies()
    .filter((cs) => !cs.unlisted)
    .map((cs) => ({
      url: `${BASE}/case-studies/${cs.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.8,
    }));

  // Bespoke project pages — distinct content from any case study — plus the two
  // rich case studies that are only reachable by direct link. Each is listed at
  // its own canonical URL. Dual-served /work/<slug> duplicates and unlisted
  // studies are intentionally left out.
  const extraPaths = [
    "/work/intouch-retail-media-platform",
    "/work/afif",
    "/work/decritiq",
    "/work/finaity",
    "/work/citydal-app",
    "/case-studies/intouch",
    "/case-studies/geneina",
  ];
  const extras: MetadataRoute.Sitemap = extraPaths.map((p) => ({
    url: `${BASE}${p}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticPages, ...caseStudies, ...extras];
}
