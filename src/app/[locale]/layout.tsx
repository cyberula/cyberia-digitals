import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { getSite } from "@/content/site";
import { services } from "@/content/services";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL, SITE_NAME } from "@/lib/seo";
import ClientBody from "@/app/ClientBody";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getSite(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: `%s`,
    },
    description: t.meta.description,
    keywords: ["startups", "marketing", "desarrollo web", "diseño", "digital agency"],
    authors: [{ name: SITE_NAME }],
    icons: {
      icon: [
        {
          url: "/assets/favicon-4-300x300.png",
          href: "/assets/favicon-4-300x300.png",
        },
      ],
    },
    openGraph: {
      siteName: SITE_NAME,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale as Locale;
  const t = getSite(locale);
  const serviceNav = services.map((s) => ({ slug: s.slug, name: s[locale].name }));

  return (
    <html lang={locale} className="dark">
      <body className="antialiased">
        <Header
          locale={locale}
          nav={t.nav}
          services={serviceNav}
          eyebrow={t.home.heroEyebrow}
        />
        <main className="flex min-h-screen flex-col overflow-x-hidden">
          {children}
        </main>
        <Footer locale={locale} nav={t.nav} footer={t.footer} services={serviceNav} />
        <ClientBody />
      </body>
    </html>
  );
}
