import type { Metadata } from "next";
import Script from "next/script";
import { jbMono, urbanist } from "@/lib/fonts";
import { PAGE_URLS, SITE_URL } from "@/lib/i18n";
import "../globals.css";
import "../site.css";
import "../consulting.css";

// Plantilla raíz en inglés (/consulting/en/). La de español está en (es).
const title = "Strategic finance and fractional CFO in Mexico | SIP·Consulting";
const description =
  "The finance team your company can finally have: financial statements, cash, projections and budget, on a monthly plan. SIP Consulting, by Simple Investment Partners.";
const shareImage = "/consulting/og-en.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: {
    canonical: PAGE_URLS.en,
    languages: { "es-MX": PAGE_URLS.es, en: PAGE_URLS.en, "x-default": PAGE_URLS.es },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description:
      "The financial leadership of a CFO, with a whole team behind it, without the cost of a full-time one.",
    locale: "en_US",
    alternateLocale: ["es_MX"],
    type: "website",
    siteName: "Simple Investment Partners",
    url: PAGE_URLS.en,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: "Strategic finance for your company · SIP·Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "The financial leadership of a CFO, with a whole team behind it, without the cost of a full-time one.",
    images: [shareImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jbMono.variable} ${urbanist.variable}`}>
      <body className="v2" data-brand="consulting">
        {children}
        {/* Medición: el mismo archivo que el sitio principal (ver js/medicion.js) */}
        <Script src="/js/medicion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
