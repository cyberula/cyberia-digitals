"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

const LABELS: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  function toLocale(target: Locale): string {
    // Replace the leading locale segment with the target locale.
    const segments = (pathname ?? "").split("/").filter(Boolean);
    if (segments.length > 0 && locales.includes(segments[0] as Locale)) {
      segments[0] = target;
    } else {
      segments.unshift(target);
    }
    return `/${segments.join("/")}`;
  }

  return (
    <div className="flex items-center gap-1 border border-cyberia-orange/30 rounded-full p-0.5">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={toLocale(l)}
            lang={l}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            className={`px-2.5 py-1 rounded-full font-roboto-mono text-xs transition-colors ${
              active
                ? "bg-cyberia-orange text-black"
                : "text-cyberia-offwhite/90 hover:text-cyberia-orange"
            }`}
          >
            {LABELS[l]}
          </Link>
        );
      })}
    </div>
  );
}
