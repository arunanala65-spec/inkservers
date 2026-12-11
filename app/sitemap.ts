import type { MetadataRoute } from "next";
import { categories, SITE, tools } from "@/lib/tools";
import { guides } from "@/lib/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    ...categories.map((c) => ({ url: `${SITE}/tools/${c.slug}/`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...tools.map((t) => ({ url: `${SITE}/${t.slug}/`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${SITE}/guides/`, changeFrequency: "monthly" as const, priority: 0.7 },
    ...guides.map((g) => ({ url: `${SITE}/guides/${g.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE}/about/`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE}/privacy-policy/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/terms/`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
