import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSite } from "@/content/site";
import { services } from "@/content/services";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaSection } from "@/components/shared/CtaSection";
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
    title: `${t.nav.services} | Cyberia Digitals`,
    description: t.home.servicesSubtitle,
    path: "/services",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.nav.services,
    itemListElement: services.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: service[locale].name,
      url: `${SITE_URL}/${locale}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={listJsonLd} />

      <PageHeader
        eyebrow={t.home.heroEyebrow}
        title={t.nav.services}
        intro={t.home.servicesSubtitle}
      />

      <section className="w-full py-14 md:py-20 bg-cyberia-black">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-1 gap-5">
            {services.map((service) => {
              const Icon = service.icon;
              const content = service[locale];
              return (
                <Link
                  key={service.slug}
                  href={`/${locale}/services/${service.slug}`}
                  className="card-glow group border border-cyberia-orange/20 bg-black/35 p-6 md:p-8 hover:border-cyberia-orange transition-colors flex flex-col md:flex-row md:items-center gap-5"
                >
                  <Icon className="w-10 h-10 text-cyberia-orange shrink-0" />
                  <div className="flex-1">
                    <h2 className="font-neuropol text-xl text-cyberia-orange group-hover:text-white transition-colors">
                      {content.name}
                    </h2>
                    <p className="mt-1 font-sans text-base text-cyberia-offwhite/80">
                      {content.tagline}
                    </p>
                    <p className="mt-3 font-sans text-base text-cyberia-offwhite/70 leading-relaxed max-w-2xl">
                      {content.intro}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-cyberia-orange shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              );
            })}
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
