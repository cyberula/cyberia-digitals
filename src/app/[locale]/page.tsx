import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSite, CONTACT } from "@/content/site";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CtaSection } from "@/components/shared/CtaSection";
import { Logo } from "@/components/ui/Logo";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { ValuePropsCarousel } from "@/components/shared/ValuePropsCarousel";
import { ClientsSection } from "@/components/shared/ClientsSection";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);
  return buildMetadata({
    locale,
    title: t.meta.title,
    description: t.meta.description,
    path: "",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cyberia Digitals",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/234013230.png`,
    image: `${SITE_URL}/assets/3252361240.png`,
    description: t.meta.description,
    email: CONTACT.email,
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${CONTACT.whatsapp}`,
      contactType: "customer service",
      availableLanguage: ["es", "en"],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cyberia Digitals",
    url: SITE_URL,
    inLanguage: ["es", "en"],
  };

  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />

      {/* Hero */}
      <section className="relative flex min-h-[620px] w-full flex-col overflow-hidden md:min-h-[80vh]">
        <HeroVideo />
        <div className="absolute inset-x-0 top-4 z-10 flex justify-center sm:hidden">
          <span className="font-magnetik text-xs uppercase tracking-widest text-cyberia-orange">
            {t.home.heroEyebrow}
          </span>
        </div>
        <div className="relative z-10 flex flex-1 flex-col items-center justify-between gap-6 px-4 pb-6 pt-8 md:justify-center md:gap-8 md:pb-10 md:pt-12">
          <div className="flex w-full flex-1 translate-y-2 items-center justify-center sm:translate-y-0 md:flex-none">
            <ValuePropsCarousel items={t.home.valueProps} locale={locale} />
          </div>
          <div className="flex w-full flex-row flex-nowrap justify-center gap-1 sm:w-auto sm:gap-4">
            <Link
              href={`/${locale}/services`}
              className="flex-[0.95] justify-center bg-black/55 backdrop-blur-lg text-cyberia-orange px-1 sm:flex-none sm:px-6 py-4 sm:py-3 font-neuropol text-xs sm:text-sm md:text-base inline-flex items-center gap-1 sm:gap-2 whitespace-nowrap border border-cyberia-orange/20 hover:border-cyberia-orange hover:bg-cyberia-orange hover:text-black transition-colors"
            >
              {t.home.heroCtaPrimary}
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="flex-[1.05] justify-center bg-black/55 backdrop-blur-lg text-cyberia-orange px-1 sm:flex-none sm:px-6 py-4 sm:py-3 font-neuropol text-xs sm:text-sm md:text-base inline-flex items-center gap-1 sm:gap-2 whitespace-nowrap border border-cyberia-orange/20 hover:border-cyberia-orange hover:bg-cyberia-orange hover:text-black transition-colors"
            >
              {t.home.heroCtaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Clients logo roll */}
      <ClientsSection />

      {/* Intro */}
      <section className="relative w-full overflow-hidden bg-black py-6 md:py-16">
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="h-40 w-[36rem] max-w-full rounded-full bg-cyberia-orange/10 blur-3xl" />
        </div>
        <div className="container relative mx-auto max-w-4xl px-4">
          <div className="relative border border-cyberia-orange/20 bg-black/35 px-6 py-8 md:px-12 md:py-12">
            <span
              className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <span
              className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <p className="font-sans text-base md:text-lg text-cyberia-offwhite/90 leading-relaxed text-justify">
              {t.home.intro}
            </p>
            <div className="mt-5 flex justify-end pr-4 sm:pr-8">
              <Logo locale={locale} imgClassName="w-36 sm:w-48" />
            </div>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="w-full py-10 md:py-20 bg-gradient-to-b from-black to-cyberia-black">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionHeading title={t.home.servicesTitle} />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => {
              const Icon = service.icon;
              const content = service[locale];
              return (
                <Link
                  key={service.slug}
                  href={`/${locale}/services/${service.slug}`}
                  className="card-glow group border border-cyberia-orange/20 bg-black/35 p-6 hover:border-cyberia-orange transition-colors"
                >
                  <Icon className="w-8 h-8 text-cyberia-orange mb-4" />
                  <h3 className="font-neuropol text-lg text-cyberia-orange group-hover:text-white transition-colors">
                    {content.name}
                  </h3>
                  <p className="mt-2 font-sans text-base text-cyberia-offwhite/80 leading-relaxed">
                    {content.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 font-magnetik text-xs text-cyberia-offwhite/90 group-hover:text-cyberia-orange">
                    {t.home.servicesCta}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work & who we work with */}
      <section className="w-full py-8 md:py-20 bg-cyberia-black">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <SectionHeading title={t.home.howTitle} />
              <ul className="mt-6 grid grid-cols-1 gap-3 md:mt-8">
                {t.home.howParagraphs.map((paragraph) => (
                  <li
                    key={paragraph}
                    className="card-glow flex items-start gap-3 border border-cyberia-orange/20 bg-black/35 p-4 md:p-5"
                  >
                    <span className="text-cyberia-orange leading-none mt-0.5" aria-hidden="true">
                      ›
                    </span>
                    <span className="font-sans text-base text-cyberia-offwhite/90 leading-relaxed">
                      {paragraph}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading title={t.home.whoTitle} />
              <ul className="mt-6 grid grid-cols-1 gap-3 md:mt-8">
                {t.home.whoItems.map((item) => (
                  <li
                    key={item}
                    className="card-glow flex items-start gap-3 border border-cyberia-orange/20 bg-black/35 p-4 md:p-5"
                  >
                    <span className="text-cyberia-orange leading-none mt-0.5" aria-hidden="true">
                      ›
                    </span>
                    <span className="font-sans text-base text-cyberia-offwhite/90 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        locale={locale}
        title={t.home.ctaTitle}
        subtitle={t.home.ctaSubtitle}
        buttonLabel={t.home.ctaButton}
      />
    </>
  );
}
