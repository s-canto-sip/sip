import type { Metadata } from "next";
import Script from "next/script";
import { jbMono, urbanist } from "@/lib/fonts";
import { PAGE_URLS, SITE_URL } from "@/lib/i18n";
import "../globals.css";
import "../site.css";
import "../consulting.css";

// Consulting tiene dos plantillas raíz: esta (español, /consulting/) y la de (en) (inglés,
// /consulting/en/). Así cada una lleva su <html lang> correcto.
const title = "Finanzas estratégicas y CFO fraccional en México | SIP·Consulting";
const shareImage = "/consulting/og.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description:
    "El equipo de finanzas que tu empresa por fin puede tener: estados financieros, efectivo, proyecciones y presupuesto, con un plan mensual. SIP Consulting, de Simple Investment Partners.",
  alternates: {
    canonical: PAGE_URLS.es,
    languages: { "es-MX": PAGE_URLS.es, en: PAGE_URLS.en, "x-default": PAGE_URLS.es },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description:
      "La dirección financiera de un CFO, con todo un equipo detrás, sin el costo de uno de tiempo completo.",
    locale: "es_MX",
    alternateLocale: ["en_US"],
    type: "website",
    siteName: "Simple Investment Partners",
    url: PAGE_URLS.es,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: "Finanzas estratégicas para tu empresa · SIP·Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "La dirección financiera de un CFO, con todo un equipo detrás, sin el costo de uno de tiempo completo.",
    images: [shareImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jbMono.variable} ${urbanist.variable}`}>
      <body className="v2" data-brand="consulting">
        {children}
        {/* Medición: el mismo archivo que el sitio principal (ver js/medicion.js) */}
        <Script src="/js/medicion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
