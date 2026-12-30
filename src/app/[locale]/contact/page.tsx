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
        glow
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
          <div className="card-glow relative border border-cyberia-orange/20 bg-black/55 backdrop-blur-sm">
            <span
              className="absolute left-0 top-0 z-10 h-6 w-6 border-l-2 border-t-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <span
              className="absolute right-0 top-0 z-10 h-6 w-6 border-r-2 border-t-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-0 left-0 z-10 h-6 w-6 border-b-2 border-l-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-0 right-0 z-10 h-6 w-6 border-b-2 border-r-2 border-cyberia-orange"
              aria-hidden="true"
            />
            <iframe
              src="https://cal.com/cyberia?embed=true&theme=dark"
              title="Cal.com — Cyberia Digitals"
              className="w-full h-[500px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
