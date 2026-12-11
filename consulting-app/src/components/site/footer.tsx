import { SIP_LOGO_PATHS, SIP_LOGO_VIEWBOX } from "@/lib/sip-logo";
import { MAIN_SITE, type Lang } from "@/lib/i18n";

const CONTACT: [string, string][] = [
  ["contacto@sipartners.com.mx", "mailto:contacto@sipartners.com.mx"],
  ["investments@sipartners.com.mx", "mailto:investments@sipartners.com.mx"],
  ["consulting@sipartners.com.mx", "mailto:consulting@sipartners.com.mx"],
];

// Same four columns as the footer of sipartners.com.mx, in this unit's colors.
// El artículo "¿Qué es un CFO fraccional?" solo existe en español: no va en el pie en inglés.
const COLUMNS: Record<Lang, { title: string; links: [string, string][] }[]> = {
  es: [
    {
      title: "Personas",
      links: [
        ["SIP", MAIN_SITE.es.sip],
        ["SIP Wealth", MAIN_SITE.es.wealth],
        ["Escríbenos", "/#contacto"],
      ],
    },
    {
      title: "Empresas",
      links: [
        ["Finanzas estratégicas", "/consulting/"],
        ["¿Qué es un CFO fraccional?", "/consulting/que-es-un-cfo-fraccional/"],
        ["Solicitar diagnóstico", "/consulting/#contacto"],
      ],
    },
    { title: "Contacto", links: CONTACT },
  ],
  en: [
    {
      title: "Individuals",
      links: [
        ["SIP", MAIN_SITE.en.sip],
        ["SIP Wealth", MAIN_SITE.en.wealth],
        ["Write to us", "/en/#contacto"],
      ],
    },
    {
      title: "Companies",
      links: [
        ["Strategic finance", "/consulting/en/"],
        ["Request a diagnosis", "/consulting/en/#contacto"],
      ],
    },
    { title: "Contact", links: CONTACT },
  ],
};

const T = {
  es: {
    tagline: "Finanzas estratégicas para empresas que escalan.",
    footer: "Pie de página",
    rights: "© 2026 Simple Investment Partners · SIP, SIP Wealth y SIP Consulting · Todos los derechos reservados.",
  },
  en: {
    tagline: "Strategic finance for companies that scale.",
    footer: "Footer",
    rights: "© 2026 Simple Investment Partners · SIP, SIP Wealth and SIP Consulting · All rights reserved.",
  },
};

export function Footer({ lang = "es" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand">
              <svg className="brand-logo" viewBox={SIP_LOGO_VIEWBOX} fill="currentColor" role="img" aria-label="SIP">
                {SIP_LOGO_PATHS.map((p) => (
                  <path key={p.d} transform={p.transform} d={p.d} />
                ))}
              </svg>
              <span className="brand-unit">Consulting</span>
            </div>
            <p>{t.tagline}</p>
          </div>
          <nav className="footer-nav" aria-label={t.footer}>
            {COLUMNS[lang].map((col) => (
              <div key={col.title}>
                <h2>{col.title}</h2>
                {col.links.map(([label, href]) => (
                  <a key={href} href={href}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <p className="footer-bottom">{t.rights}</p>
      </div>
    </footer>
  );
}
