// Same markup and classes as the header of every sipartners.com.mx page (styled by ./site.css).
// Links are plain <a>: the other sections are a separate static site under the same domain.
// "Contáctanos" opens the conversation directly (WhatsApp, or mail until the number is set).
import { contactLink, diagnosticMessage } from "@/lib/contact";
import { MAIN_SITE, type Lang } from "@/lib/i18n";
import { NavGroup } from "./nav-group";

const T = {
  es: {
    homeLabel: "Ir al inicio de Simple Investment Partners",
    main: "Principal",
    home: "Inicio",
    people: "Personas",
    sipSub: "Para quien empieza a invertir",
    wealthSub: "Para quien ya tiene un patrimonio",
    companies: "Empresas",
    strategic: "Finanzas estratégicas",
    strategicSub: "CFO fraccional para tu empresa",
    soon: "Próximamente",
    contact: "Contáctanos",
    openMenu: "Abrir menú",
    language: "Idioma",
  },
  en: {
    homeLabel: "Go to the Simple Investment Partners home page",
    main: "Main",
    home: "Home",
    people: "Individuals",
    sipSub: "For those starting to invest",
    wealthSub: "For those who already have wealth",
    companies: "Companies",
    strategic: "Strategic finance",
    strategicSub: "A fractional CFO for your company",
    soon: "Coming soon",
    contact: "Contact us",
    openMenu: "Open menu",
    language: "Language",
  },
};

// otherHref: la misma página en el otro idioma. Sin ella (el artículo solo existe en
// español) el botón lleva a la portada de Consulting en inglés.
export function Nav({ lang = "es", otherHref }: { lang?: Lang; otherHref?: string }) {
  const t = T[lang];
  const site = MAIN_SITE[lang];
  const cta = contactLink(diagnosticMessage(lang), lang);
  const other = otherHref ?? MAIN_SITE[lang === "es" ? "en" : "es"].consulting;
  return (
    <header className="topbar">
      <a href={site.home} className="topbar__brand" aria-label={t.homeLabel}>
        <img src="/img/SIP_ICON_W.png" alt="" width={28} height={28} />
        <span>Simple Investment Partners</span>
      </a>
      <nav className="topbar__nav" aria-label={t.main}>
        <a href={site.home}>{t.home}</a>
        <NavGroup id="menuPersonas" label={t.people}>
          <p className="topbar__menu-label">SIP Investments</p>
          <a href={site.sip}>
            SIP<small>{t.sipSub}</small>
          </a>
          <a href={site.wealth}>
            SIP Wealth<small>{t.wealthSub}</small>
          </a>
        </NavGroup>
        <NavGroup id="menuEmpresas" label={t.companies} current>
          <p className="topbar__menu-label">SIP Consulting</p>
          <a href={site.consulting} aria-current="page">
            {t.strategic}
            <small>{t.strategicSub}</small>
          </a>
          <span className="topbar__soon">
            Mentat<small>{t.soon}</small>
          </span>
        </NavGroup>
      </nav>
      <div className="topbar__lang" aria-label={t.language}>
        {lang === "es" ? (
          <>
            <span aria-current="true">ES</span>
            <a href={other} hrefLang="en" lang="en">
              EN
            </a>
          </>
        ) : (
          <>
            <a href={other} hrefLang="es" lang="es">
              ES
            </a>
            <span aria-current="true">EN</span>
          </>
        )}
      </div>
      <a {...cta} className="topbar__cta">
        {t.contact}
      </a>
      <details className="topbar-menu">
        <summary aria-label={t.openMenu}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </summary>
        <div className="topbar-menu-panel">
          <a href={site.home}>{t.home}</a>
          <p className="topbar-menu-label">{t.people} · SIP Investments</p>
          <a href={site.sip}>SIP</a>
          <a href={site.wealth}>SIP Wealth</a>
          <p className="topbar-menu-label">{t.companies} · SIP Consulting</p>
          <a href={site.consulting} aria-current="page">
            {t.strategic}
          </a>
          <span className="topbar-menu-soon">
            Mentat <small>{t.soon}</small>
          </span>
          <a {...cta} className="topbar-menu-cta">
            {t.contact}
          </a>
        </div>
      </details>
    </header>
  );
}
