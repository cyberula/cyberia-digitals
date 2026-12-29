import type { Metadata } from "next";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

export const SITE_URL = "https://cyberia.com.ar";
export const SITE_NAME = "Cyberia Digitals";

/** Builds an absolute localized URL for a locale-relative path ("" = home). */
export function localeUrl(locale: Locale, path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const withLocale = cleanPath === "/" ? `/${locale}` : `/${locale}${cleanPath}`;
  return `${SITE_URL}${withLocale}`;
}

/**
 * Builds complete page metadata with canonical + hreflang alternates,
 * Open Graph and Twitter cards derived automatically from a shared path.
 */
export function buildMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const { locale, title, description, path, keywords, noIndex } = opts;

  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = localeUrl(l, path);
  }
  languages["x-default"] = localeUrl(defaultLocale, path);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: localeUrl(locale, path),
      languages,
    },
    openGraph: {
      title,
      description,
      url: localeUrl(locale, path),
      siteName: SITE_NAME,
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/assets/3252361240.png`,
          width: 800,
          height: 600,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/assets/3252361240.png`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
