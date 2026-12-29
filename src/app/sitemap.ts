import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/lib/i18n";
import { services } from "@/content/services";
import { SITE_URL } from "@/lib/seo";

type SitemapEntry = {
  locale: Locale;
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

function buildEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];

  for (const locale of locales) {
    entries.push({ locale, path: "", priority: 1, changeFrequency: "weekly" });
    entries.push({ locale, path: "/services", priority: 0.9, changeFrequency: "weekly" });
    entries.push({ locale, path: "/about", priority: 0.7, changeFrequency: "monthly" });
    entries.push({ locale, path: "/contact", priority: 0.8, changeFrequency: "monthly" });

    for (const service of services) {
      entries.push({
        locale,
        path: `/services/${service.slug}`,
        priority: 0.8,
        changeFrequency: "weekly",
      });
    }
  }

  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = buildEntries();

  return entries.map(({ locale, path, priority, changeFrequency }) => {
    const languages: Record<string, string> = {};
    for (const l of locales) {
      languages[l] = `${SITE_URL}/${l}${path}`;
    }

    return {
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages },
    };
  });
}
