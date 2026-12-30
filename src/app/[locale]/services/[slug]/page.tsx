import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSite } from "@/content/site";
import { services, getService } from "@/content/services";
import { PageHeader } from "@/components/shared/PageHeader";
import { CtaSection } from "@/components/shared/CtaSection";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const service of services) {
      params.push({ locale, slug: service.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const service = getService(slug);
  if (!service) {
    return {};
  }
  const content = service[locale];
  return buildMetadata({
    locale,
    title: content.seoTitle,
    description: content.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const content = service[locale];
  const Icon = service.icon;
  const serviceUrl = `${SITE_URL}/${locale}/services/${service.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.name,
    serviceType: content.name,
    description: content.intro,
    url: serviceUrl,
    inLanguage: locale,
    areaServed: "Worldwide",
    provider: {
      "@type": "Organization",
      name: "Cyberia Digitals",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      areaServed: "Worldwide",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.nav.home,
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.nav.services,
        item: `${SITE_URL}/${locale}/services`,
      },
      { "@type": "ListItem", position: 3, name: content.name },
    ],
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <PageHeader eyebrow={t.nav.services} title={content.name} intro={content.intro} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="w-full border-b border-cyberia-orange/20 bg-black">
        <div className="container mx-auto max-w-5xl px-4 py-3">
          <ol className="flex flex-wrap items-center gap-1 font-magnetik text-xs text-cyberia-offwhite/70">
            <li>
              <Link href={`/${locale}`} className="hover:text-cyberia-orange">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3 h-3" />
            </li>
            <li>
              <Link href={`/${locale}/services`} className="hover:text-cyberia-orange">
                {t.nav.services}
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3 h-3" />
            </li>
            <li aria-current="page" className="text-cyberia-orange">
              {content.name}
            </li>
          </ol>
        </div>
      </nav>

      {/* Features */}
      <section className="w-full py-14 md:py-20 bg-cyberia-black">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex items-center gap-3 mb-8">
            <Icon className="w-8 h-8 text-cyberia-orange" />
            <h2 className="font-neuropol text-2xl md:text-3xl text-cyberia-orange">
              {content.tagline}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {content.features.map((feature) => (
              <div
                key={feature.title}
                className="card-glow border border-cyberia-orange/20 bg-black/35 p-6"
              >
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-cyberia-orange mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-neuropol text-base text-cyberia-orange">
                      {feature.title}
                    </h3>
                    <p className="mt-2 font-sans text-base text-cyberia-offwhite/80 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full py-14 md:py-20 bg-black">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="font-neuropol text-2xl md:text-3xl text-cyberia-orange text-center mb-10">
            FAQ
          </h2>
          <div className="space-y-3">
            {content.faqs.map((faq) => (
              <details
                key={faq.q}
                className="card-glow border border-cyberia-orange/20 bg-black/35 group"
              >
                <summary className="flex cursor-pointer items-center justify-between px-5 py-4 font-neuropol text-sm md:text-base text-cyberia-orange list-none">
                  {faq.q}
                  <span className="text-cyberia-orange text-xl ml-4">+</span>
                </summary>
                <p className="px-5 pb-5 font-sans text-base text-cyberia-offwhite/85 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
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
