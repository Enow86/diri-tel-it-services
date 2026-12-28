import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/blocks";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsApp } from "@/components/WhatsApp";
import { dictionaries, isLocale, locales } from "@/content/ui";
import { contact, siteName, siteUrl, socials } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  twitter: { card: "summary_large_image" },
  // Search engines stay away until the owner switches the site live.
  robots: process.env.SITE_LIVE === "true" ? undefined : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-amber focus:p-3">{t.common.skip}</a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <WhatsApp locale={locale} />
        <Analytics locale={locale} />
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: siteName, url: siteUrl,
          logo: `${siteUrl}/brand/logo.svg`, areaServed: { "@type": "Country", name: "Cameroon" }, slogan: t.tagline,
          ...(contact.email && { email: contact.email }), ...(contact.phone && { telephone: contact.phone }),
          sameAs: socials.map(([, url]) => url).filter(Boolean),
        }} />
      </body>
    </html>
  );
}
