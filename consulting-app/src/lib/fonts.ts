import localFont from "next/font/local";

// Una sola familia en todo el sitio, como sipartners.com.mx: Urbanist en títulos, texto y números.
// Las fuentes viven en app/fonts (subconjunto latin de Google Fonts) para que el build
// no dependa de descargar nada de Google: el 2026-11-20 una falla de esa descarga
// detuvo la publicación.
export const urbanist = localFont({
  src: "../app/fonts/urbanist-latin.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-urbanist",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const jbMono = localFont({
  src: "../app/fonts/jetbrains-mono-400-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-jbmono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});
