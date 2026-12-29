import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { SiteStrings } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

type FooterProps = {
  locale: Locale;
  nav: SiteStrings["nav"];
  footer: SiteStrings["footer"];
  services: { slug: string; name: string }[];
};

export function Footer({ locale, nav, footer, services }: FooterProps) {
  return (
    <footer className="w-full bg-black border-t border-cyberia-orange/20">
      <div className="container mx-auto max-w-6xl py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col items-start gap-4">
            <Logo locale={locale} />
            <p className="font-sans text-base text-cyberia-offwhite/80 leading-relaxed">
              {footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-neuropol text-sm text-cyberia-orange mb-4">
              {footer.servicesTitle}
            </h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${locale}/services/${s.slug}`}
                    className="font-sans text-base text-cyberia-offwhite/80 hover:text-cyberia-orange transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-neuropol text-sm text-cyberia-orange mb-4">
              {footer.companyTitle}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="font-sans text-base text-cyberia-offwhite/80 hover:text-cyberia-orange transition-colors"
                >
                  {nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/services`}
                  className="font-sans text-base text-cyberia-offwhite/80 hover:text-cyberia-orange transition-colors"
                >
                  {nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="font-sans text-base text-cyberia-offwhite/80 hover:text-cyberia-orange transition-colors"
                >
                  {nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-neuropol text-sm text-cyberia-orange mb-4">
              {footer.legalTitle}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="font-sans text-base text-cyberia-offwhite/80 hover:text-cyberia-orange transition-colors"
                >
                  {nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="font-sans text-base text-cyberia-offwhite/80 hover:text-cyberia-orange transition-colors"
                >
                  {nav.about}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cyberia-orange/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-roboto-mono text-xs text-cyberia-offwhite/70 text-center">
            © {new Date().getFullYear()} Cyberia Digitals. {footer.rights}
          </p>
          <p className="font-roboto-mono text-xs text-cyberia-offwhite/70">
            strategy · design · growth
          </p>
        </div>
      </div>
    </footer>
  );
}
