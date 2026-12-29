import type { MetadataRoute } from "next";
import { caseStudies } from "./lib/proof";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://charlieallen.dev";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // Published case studies only (never drafts)
    ...caseStudies
      .filter((study) => study.published)
      .map((study) => ({
        url: `${baseUrl}/work/${study.slug}`,
        lastModified: new Date(),
        changeFrequency: "yearly" as const,
        priority: 0.8,
      })),
  ];
}
