import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { dictionary } from "@/lib/i18n";
import { dirFor, getLocale } from "@/lib/locale";
import { readSiteUrl } from "@/lib/site";
import "./globals.css";

const sans = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const display = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const viewport: Viewport = {
  themeColor: "#041416",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const meta = dictionary[locale].meta;
  const siteUrl = readSiteUrl();
  return {
    ...(siteUrl ? { metadataBase: siteUrl } : {}),
    applicationName: meta.siteName,
    title: {
      default: meta.homeTitle,
      template: meta.titleTemplate,
    },
    description: meta.homeDescription,
    icons: {
      icon: [{ url: "/brand/aman-x-icon.png", type: "image/png" }],
      apple: [{ url: "/brand/aman-x-icon.png" }],
    },
    openGraph: {
      type: "website",
      title: meta.homeTitle,
      description: meta.homeDescription,
      locale: locale === "ar" ? "ar" : "en",
      siteName: meta.siteName,
      ...(siteUrl
        ? { images: [{ url: "/brand/aman-x-logo.jpg", alt: dictionary[locale].logoAlt }] }
        : {}),
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const copy = dictionary[locale];
  const siteUrl = readSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AMAN X",
    alternateName: "أمان إكس",
    description: copy.meta.homeDescription,
    ...(siteUrl
      ? {
          url: siteUrl.origin,
          logo: new URL("/brand/aman-x-logo.jpg", siteUrl).toString(),
        }
      : {}),
  };

  return (
    <html lang={locale} dir={dirFor(locale)} className={`${sans.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#main">
          {copy.skip}
        </a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
