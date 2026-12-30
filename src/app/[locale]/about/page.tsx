import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSite, CONTACT } from "@/content/site";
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
    title: t.about.seoTitle,
    description: t.about.seoDescription,
    path: "/about",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: t.about.title,
    url: `${SITE_URL}/${locale}/about`,
    inLanguage: locale,
    about: {
      "@type": "Organization",
      name: "Cyberia Digitals",
      url: SITE_URL,
      email: CONTACT.email,
    },
  };

  return (
    <>
      <JsonLd data={aboutJsonLd} />

      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title} />

      <section className="w-full py-14 md:py-20 bg-cyberia-black">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="space-y-4">
            {t.about.intro.map((paragraph, i) => (
              <p
                key={i}
                className="font-sans text-base text-cyberia-offwhite/90 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="w-full py-14 md:py-20 bg-gradient-to-b from-cyberia-black to-black">
        <div className="container mx-auto max-w-5xl px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-glow border border-cyberia-orange/20 bg-black/35 p-8">
            <h2 className="font-neuropol text-2xl text-cyberia-orange mb-4">
              {t.about.missionTitle}
            </h2>
            <p className="font-sans text-base text-cyberia-offwhite/90 leading-relaxed">
              {t.about.mission}
            </p>
          </div>
          <div className="card-glow border border-cyberia-orange/20 bg-black/35 p-8">
            <h2 className="font-neuropol text-2xl text-cyberia-orange mb-4">
              {t.about.visionTitle}
            </h2>
            <p className="font-sans text-base text-cyberia-offwhite/90 leading-relaxed">
              {t.about.vision}
            </p>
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
