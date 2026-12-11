// Consulting en dos idiomas: español en /consulting/ y inglés en /consulting/en.
// Cada componente guarda sus textos en un objeto { es, en } y recibe el idioma por prop.
export type Lang = "es" | "en";

export const SITE_URL = "https://sipartners.com.mx";
export const PAGE_URLS: Record<Lang, string> = {
  es: `${SITE_URL}/consulting/`,
  en: `${SITE_URL}/consulting/en/`,
};

// Rutas del sitio principal (páginas estáticas) en cada idioma.
export const MAIN_SITE: Record<Lang, { home: string; sip: string; wealth: string; consulting: string }> = {
  es: { home: "/", sip: "/sip.html", wealth: "/sip-wealth.html", consulting: "/consulting/" },
  en: { home: "/en/", sip: "/en/sip.html", wealth: "/en/sip-wealth.html", consulting: "/consulting/en/" },
};
