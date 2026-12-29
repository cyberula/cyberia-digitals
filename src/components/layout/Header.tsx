"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { SiteStrings } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

type HeaderProps = {
  locale: Locale;
  nav: SiteStrings["nav"];
  services: { slug: string; name: string }[];
};

export function Header({ locale, nav, services }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const links = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/services`, label: nav.services, dropdown: true },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyberia-orange/20 bg-black/85 backdrop-blur">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Logo locale={locale} />

          {/* Desktop nav */}
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-1">
            {links.map((link) =>
              link.dropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    className="flex items-center gap-1 px-3 py-2 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange transition-colors"
                  >
                    {link.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-72 pt-2">
                      <div className="bg-black border border-cyberia-orange/30 shadow-xl p-2">
                        <Link
                          href={`/${locale}/services`}
                          className="block px-3 py-2 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange hover:bg-cyberia-orange/5"
                        >
                          {nav.allServices}
                        </Link>
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/${locale}/services/${s.slug}`}
                            className="block px-3 py-2 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange hover:bg-cyberia-orange/5"
                          >
                            {s.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <Link
              href={`/${locale}/contact`}
              className="bg-cyberia-orange text-black px-4 py-2 font-neuropol text-sm hover:bg-black hover:text-cyberia-orange border border-transparent hover:border-cyberia-orange transition-colors whitespace-nowrap"
            >
              {nav.cta}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              className="p-2 text-cyberia-orange border border-cyberia-orange/30 rounded"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-cyberia-orange/20 bg-black">
          <nav aria-label="Móvil" className="container mx-auto max-w-6xl py-4 flex flex-col gap-1">
            <Link
              href={`/${locale}`}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange"
            >
              {nav.home}
            </Link>
            <Link
              href={`/${locale}/services`}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange"
            >
              {nav.services}
            </Link>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/${locale}/services/${s.slug}`}
                onClick={() => setMobileOpen(false)}
                className="pl-7 py-2 font-sans text-base text-cyberia-offwhite/70 hover:text-cyberia-orange"
              >
                {s.name}
              </Link>
            ))}
            <Link
              href={`/${locale}/about`}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange"
            >
              {nav.about}
            </Link>
            <Link
              href={`/${locale}/contact`}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 font-sans text-base text-cyberia-offwhite/90 hover:text-cyberia-orange"
            >
              {nav.contact}
            </Link>
            <Link
              href={`/${locale}/contact`}
              onClick={() => setMobileOpen(false)}
              className="mt-3 bg-cyberia-orange text-black px-4 py-2.5 font-neuropol text-sm text-center hover:bg-black hover:text-cyberia-orange border border-transparent hover:border-cyberia-orange transition-colors"
            >
              {nav.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
