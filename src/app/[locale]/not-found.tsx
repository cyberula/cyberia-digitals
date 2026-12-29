"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { getSite } from "@/content/site";

export default function LocaleNotFound() {
  const pathname = usePathname();
  const segment = pathname?.split("/")[1] ?? "";
  const locale: Locale = isLocale(segment) ? segment : defaultLocale;
  const t = getSite(locale);

  return (
    <section className="w-full py-24 md:py-32 bg-cyberia-black text-center">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="font-neuropol text-7xl md:text-8xl text-cyberia-orange mb-6">
          404
        </div>
        <h1 className="font-neuropol text-2xl md:text-3xl text-cyberia-orange mb-4">
          {locale === "es" ? "Página no encontrada" : "Page not found"}
        </h1>
        <p className="font-sans text-base text-cyberia-offwhite/80 mb-8">
          {locale === "es"
            ? "La página que buscás no existe o fue movida."
            : "The page you're looking for doesn't exist or has moved."}
        </p>
        <Link
          href={`/${locale}`}
          className="inline-block bg-cyberia-orange text-black px-6 py-3 font-neuropol text-sm hover:bg-black hover:text-cyberia-orange border border-transparent hover:border-cyberia-orange transition-colors"
        >
          {t.nav.home}
        </Link>
      </div>
    </section>
  );
}
