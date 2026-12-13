import type { MetadataRoute } from "next";
import { categories, SITE, tools } from "@/lib/tools";
import { guides } from "@/lib/guides";

export const dynamic = "force-static";

// Tanggal perubahan konten terakhir; perbarui saat konten berubah.
const LAST_MODIFIED = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { lastModified: LAST_MODIFIED, url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    ...categories.map((c) => ({ lastModified: LAST_MODIFIED, url: `${SITE}/tools/${c.slug}/`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...tools.map((t) => ({ lastModified: LAST_MODIFIED, url: `${SITE}/${t.slug}/`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { lastModified: LAST_MODIFIED, url: `${SITE}/bug-bounty/`, changeFrequency: "daily" as const, priority: 0.9 },
    { lastModified: LAST_MODIFIED, url: `${SITE}/guides/`, changeFrequency: "monthly" as const, priority: 0.7 },
    ...guides.map((g) => ({ lastModified: LAST_MODIFIED, url: `${SITE}/guides/${g.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { lastModified: LAST_MODIFIED, url: `${SITE}/about/`, changeFrequency: "yearly", priority: 0.4 },
    { lastModified: LAST_MODIFIED, url: `${SITE}/privacy-policy/`, changeFrequency: "yearly", priority: 0.3 },
    { lastModified: LAST_MODIFIED, url: `${SITE}/terms/`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
