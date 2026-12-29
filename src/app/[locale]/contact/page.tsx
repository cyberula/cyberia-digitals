import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSite, CONTACT } from "@/content/site";
import { PageHeader } from "@/components/shared/PageHeader";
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
    title: t.contact.seoTitle,
    description: t.contact.seoDescription,
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: t.contact.title,
    url: `${SITE_URL}/${locale}/contact`,
    inLanguage: locale,
    mainEntity: {
      "@type": "Organization",
      name: "Cyberia Digitals",
      email: CONTACT.email,
      url: SITE_URL,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${CONTACT.whatsapp}`,
        contactType: "customer service",
        availableLanguage: ["es", "en"],
      },
    },
  };

  return (
    <>
      <JsonLd data={contactJsonLd} />

      <PageHeader
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        intro={t.contact.intro}
      />

      <section className="relative w-full py-14 md:py-20 bg-cyberia-black overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'url("/assets/ezgif-28e648f985b5e163.gif")',
            backgroundRepeat: "repeat",
            backgroundSize: "180px auto",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 container mx-auto max-w-4xl px-4">
          <div>
            <h2 className="font-neuropol text-xl text-cyberia-orange mb-6">
              {t.home.ctaTitle}
            </h2>
            <div className="border border-cyberia-orange/20 bg-black/35 overflow-hidden">
              <iframe
                src="https://cal.com/cyberia?embed=true&theme=dark"
                title="Cal.com — Cyberia Digitals"
                className="w-full h-[640px] md:h-[700px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
