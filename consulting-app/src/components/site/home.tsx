import { Nav } from "@/components/site/nav";
import { Forecast } from "@/components/site/forecast";
import { UnitLockup } from "@/components/site/unit-lockup";
import { SERVICE_CARDS } from "@/components/site/services";
import { Faq, FAQ_ITEMS } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { Industries } from "@/components/site/industries";
import { Analyses } from "@/components/site/analyses";
import { Diagnostic } from "@/components/site/diagnostic";
import { CONTACT_EMAIL, contactLink, diagnosticMessage } from "@/lib/contact";
import { MAIN_SITE, PAGE_URLS, type Lang } from "@/lib/i18n";

// Built from the same pieces as sipartners.com.mx (css/site.css, mirrored in ./site.css),
// so both sites share widths, type, spacing and components; mint is this unit's color.
// Each section has its own shape (quotes, before/after, timeline, cards, mosaic) in ./consulting.css.
// La misma página sirve /consulting/ (español) y /consulting/en/ (inglés): los textos van en COPY.

type Step = { h: string; p: string; when?: string; later?: boolean };

const COPY = {
  es: {
    serviceDescription:
      "Unidad de finanzas estratégicas de Simple Investment Partners: la dirección financiera de un CFO, con todo un equipo detrás, para startups y pymes.",
    serviceName: "Finanzas estratégicas (CFO fraccional)",
    serviceType: "CFO fraccional",
    country: "México",
    heroA: "El equipo de finanzas que tu empresa ",
    heroB: "por fin puede tener.",
    heroLead:
      "Ordenamos tus números para que dirijas con un plan y no a ciegas: estados financieros, efectivo, proyecciones y presupuesto. Nos metemos en la operación para entender tu negocio.",
    cta: "Agenda una llamada",
    panel: "Caja · pronóstico a 13 semanas",
    today: "hoy",
    week: "s",
    example: "Ejemplo",
    thoughtsTitle: "¿Te suena?",
    // Lo que un dueño se dice a sí mismo justo antes de llamarnos.
    thoughts: [
      "Vendimos más que nunca y no hay dinero en la cuenta.",
      "¿Me alcanza para la nómina del 15?",
      "Quiero abrir otra sucursal, pero no sé si la que tengo deja dinero.",
      "Mi contador me manda los estados financieros y no les entiendo.",
      "El inversionista pidió el modelo financiero y no tenemos uno.",
      "Subimos precios y no sé si fue suficiente.",
    ],
    thoughtsOut: "Es justo cuando nos llaman.",
    blindA: "Dirige tu empresa con números, ",
    blindB: "no a ciegas.",
    beforeLabel: "Hoy · con el estado de cuenta",
    movesLabel: "Últimos movimientos de ejemplo",
    moves: [
      ["Depósito de cliente", "+$58,200"],
      ["Renta del local", "−$45,000"],
      ["Proveedor", "−$23,900"],
      ["Comisiones bancarias", "−$1,240"],
    ],
    balanceK: "Saldo disponible",
    balance: "$412,380",
    beforeNote: "Sabes cuánto tienes hoy. No sabes si alcanza el día 15.",
    afterLabel: "Con SIP · con números",
    blindOut:
      "Eso hace un CFO. Contratar uno de tiempo completo toma meses y entra a una nómina que ya no baja. Con SIP tienes la dirección financiera de un CFO, con todo un equipo detrás, por un pago mensual fijo.",
    servicesTitle: "Lo que hacemos.",
    servicesLead:
      "Cada empresa toma lo que necesita. La primera llamada define el alcance: a veces es una pieza, a veces son varias.",
    stepsTitle: "De la primera llamada al trabajo de fondo.",
    step: "Paso",
    // Los cuatro pasos y lo que viene después, en una sola línea de tiempo.
    timeline: [
      { h: "Primera llamada", p: "Nos conocemos y hacemos un pre-diagnóstico. De ahí sale la propuesta: plan, alcance y precio." },
      { h: "Firma", p: "Si te hace sentido, firmamos la documentación necesaria." },
      { h: "Onboarding", p: "Una sesión con tu equipo y el de SIP para acordar cómo vamos a trabajar." },
      { h: "Empezamos", p: "Nos compartes la información que pida el equipo y arrancamos." },
      { h: "Primeros avances", p: "Mejoras concretas mientras ordenamos todo lo demás.", when: "Primer mes", later: true },
      { h: "Trabajo de fondo", p: "Tu información ya está digerida y procesada: decides con números.", when: "Tercer mes", later: true },
    ] as Step[],
    timeNote:
      "No hay plazo forzoso. Recomendamos al menos tres meses: es lo que toma recibir tu información, entenderla y convertirla en trabajo de fondo.",
    priceTitle: "Cómo se cotiza.",
    priceLead:
      "No publicamos tarifa porque el alcance no se repite: lo que necesita una empresa a punto de levantar capital no es lo que necesita una que va por su tercera sucursal.",
    planTag: "La que preferimos",
    planTitle: "Plan mensual",
    planText: "Acompañamiento continuo con un monto fijo al mes: cierre, pronóstico y decisiones, cada mes.",
    projectTag: "Con fecha de entrega",
    projectTitle: "Por proyecto",
    projectText: "Para un objetivo puntual: levantar capital, ordenar márgenes o dejar instalado el modelo y el tablero.",
    priceNote:
      "El monto depende de la etapa de la empresa, la complejidad de la operación y la profundidad del acompañamiento. Sale de la primera llamada.",
    teamTitle: "Quién está detrás",
    teamBig:
      "Venimos de las finanzas corporativas y del mundo tech. Hacemos el trabajo complejo para que tú recibas algo claro.",
    teamFoot: "Nos metemos en la operación y en el día a día para entender tu negocio.",
    teamK: "Todo un equipo",
    teamSmall: "Y un equipo detrás: tu empresa recibe el criterio de varias personas, no el tiempo de una sola.",
    filesK: "Lo que construimos se queda en tu empresa",
    // Lo que se entrega, como archivos: queda en la empresa aunque terminemos de trabajar juntos.
    files: [
      ["Modelo financiero", "XLS", "xls"],
      ["Presupuesto anual", "XLS", "xls"],
      ["Tablero de caja", "BI", "bi"],
      ["Reporte mensual para socios", "PPT", "ppt"],
    ],
    filesSmall: "En las herramientas que ya usas: Excel, PowerPoint y Power BI, con apoyo de IA.",
    workedK: "Hemos trabajado con",
    worked: [
      "Restaurantes",
      "Naves industriales",
      "Fabricantes de alimentos",
      "Podcasts y medios digitales",
      "Escuelas en línea",
      "Tecnología para bancos",
      "Entregas de última milla",
      "Proyectos de inversión inmobiliaria",
    ],
    soon: "Próximamente",
    faqTitle: "Lo que siempre nos preguntan.",
    contactTitle: "Pongamos tu dinero bajo control.",
    contactLead:
      "Seis preguntas rápidas. Al final te decimos por dónde empezaríamos y abres la conversación por WhatsApp con tu caso ya explicado.",
    mailA: "¿Prefieres correo? Escríbenos a ",
    talk: "Hablemos",
  },
  en: {
    serviceDescription:
      "The strategic finance unit of Simple Investment Partners: the financial leadership of a CFO, with a whole team behind it, for startups and small and mid-sized companies in Mexico.",
    serviceName: "Strategic finance (fractional CFO)",
    serviceType: "Fractional CFO",
    country: "Mexico",
    heroA: "The finance team your company ",
    heroB: "can finally have.",
    heroLead:
      "We put your numbers in order so you run your company with a plan, not in the dark: financial statements, cash, projections and budget. We get into your operations to understand your business.",
    cta: "Schedule a call",
    panel: "Cash · 13-week forecast",
    today: "today",
    week: "w",
    example: "Example",
    thoughtsTitle: "Sound familiar?",
    thoughts: [
      "We sold more than ever and there's no money in the account.",
      "Will I have enough for payroll on the 15th?",
      "I want to open another location, but I don't know if the one I have makes money.",
      "My accountant sends me the financial statements and I don't understand them.",
      "The investor asked for the financial model and we don't have one.",
      "We raised prices and I don't know if it was enough.",
    ],
    thoughtsOut: "That's exactly when they call us.",
    blindA: "Run your company with numbers, ",
    blindB: "not in the dark.",
    beforeLabel: "Today · with the bank statement",
    movesLabel: "Recent example transactions",
    moves: [
      ["Customer deposit", "+MX$58,200"],
      ["Store rent", "−MX$45,000"],
      ["Supplier", "−MX$23,900"],
      ["Bank fees", "−MX$1,240"],
    ],
    balanceK: "Available balance",
    balance: "MX$412,380",
    beforeNote: "You know how much you have today. You don't know if it'll last until the 15th.",
    afterLabel: "With SIP · with numbers",
    blindOut:
      "That's what a CFO does. Hiring a full-time one takes months and adds a salary that never goes down. With SIP you get the financial leadership of a CFO, with a whole team behind it, for a fixed monthly fee.",
    servicesTitle: "What we do.",
    servicesLead:
      "Each company takes what it needs. The first call defines the scope: sometimes it's one piece, sometimes several.",
    stepsTitle: "From the first call to the deeper work.",
    step: "Step",
    timeline: [
      { h: "First call", p: "We get to know each other and do a pre-diagnosis. The proposal comes out of it: plan, scope and price." },
      { h: "Signing", p: "If it makes sense to you, we sign the necessary paperwork." },
      { h: "Onboarding", p: "A session with your team and ours to agree on how we'll work together." },
      { h: "We start", p: "You share the information our team asks for and we get going." },
      { h: "First results", p: "Concrete improvements while we put everything else in order.", when: "First month", later: true },
      { h: "The deeper work", p: "Your information is now digested and processed: you decide with numbers.", when: "Third month", later: true },
    ] as Step[],
    timeNote:
      "There's no minimum term. We recommend at least three months: that's what it takes to receive your information, understand it and turn it into deeper work.",
    priceTitle: "How pricing works.",
    priceLead:
      "We don't publish a rate because no two scopes are the same: what a company about to raise capital needs isn't what one opening its third location needs.",
    planTag: "Our preferred option",
    planTitle: "Monthly plan",
    planText: "Ongoing support for a fixed monthly amount: close, forecast and decisions, every month.",
    projectTag: "With a delivery date",
    projectTitle: "Per project",
    projectText: "For a specific goal: raising capital, fixing margins or setting up the model and the dashboard.",
    priceNote:
      "The amount depends on the company's stage, the complexity of its operations and how deep the support goes. It comes out of the first call.",
    teamTitle: "Who's behind it",
    teamBig: "We come from corporate finance and the tech world. We do the complex work so you get something clear.",
    teamFoot: "We get into your operations and day-to-day to understand your business.",
    teamK: "A whole team",
    teamSmall: "And a team behind us: your company gets the judgment of several people, not the time of just one.",
    filesK: "What we build stays with your company",
    files: [
      ["Financial model", "XLS", "xls"],
      ["Annual budget", "XLS", "xls"],
      ["Cash dashboard", "BI", "bi"],
      ["Monthly report for partners", "PPT", "ppt"],
    ],
    filesSmall: "In the tools you already use: Excel, PowerPoint and Power BI, with help from AI.",
    workedK: "We've worked with",
    worked: [
      "Restaurants",
      "Industrial warehouses",
      "Food manufacturers",
      "Podcasts and digital media",
      "Online schools",
      "Technology for banks",
      "Last-mile delivery",
      "Real estate investment projects",
    ],
    soon: "Coming soon",
    faqTitle: "What people always ask us.",
    contactTitle: "Let's get your money under control.",
    contactLead:
      "Six quick questions. At the end we'll tell you where we'd start, and you can open the conversation on WhatsApp with your case already explained.",
    mailA: "Prefer email? Write to us at ",
    talk: "Let's talk",
  },
};

// Mismos nombres y cargos que en el Inicio de sipartners.com.mx.
const PEOPLE: [string, string][] = [
  ["Diego Sosa García", "Co-Founder & CEO"],
  ["Santiago Salgado García", "Co-Founder & CFO"],
  ["Sergio Alejandro Canto Arizpe", "Co-Founder & COO"],
];

// Solo datos visibles en la página o confirmados: nada de cifras ni credenciales sin respaldo.
function structuredData(lang: Lang) {
  const t = COPY[lang];
  const url = PAGE_URLS[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://sipartners.com.mx/#organization",
        name: "Simple Investment Partners",
        alternateName: "SIP",
        url: "https://sipartners.com.mx/",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${PAGE_URLS.es}#consulting`,
        name: "SIP·Consulting",
        url,
        email: CONTACT_EMAIL,
        description: t.serviceDescription,
        parentOrganization: { "@id": "https://sipartners.com.mx/#organization" },
        areaServed: { "@type": "Country", name: t.country },
      },
      {
        "@type": "Service",
        name: t.serviceName,
        serviceType: t.serviceType,
        url,
        provider: { "@id": `${PAGE_URLS.es}#consulting` },
        areaServed: { "@type": "Country", name: t.country },
      },
      {
        "@type": "FAQPage",
        inLanguage: lang === "es" ? "es-MX" : "en",
        mainEntity: FAQ_ITEMS[lang].map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      },
    ],
  };
}

export function Home({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const other = MAIN_SITE[lang === "es" ? "en" : "es"].consulting;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }}
      />
      <Nav lang={lang} otherHref={other} />
      <main id="main">
        <section className="h-hero c-hero" aria-labelledby="hero-title">
          <div className="h-wrap h-hero__grid">
            <div className="h-hero__copy">
              <UnitLockup />
              <h1 id="hero-title">
                {t.heroA}
                <em>{t.heroB}</em>
              </h1>
              <Industries lang={lang} />
              <p>{t.heroLead}</p>
              <div className="h-hero__cta">
                <a className="h-btn h-btn--solid" {...contactLink(diagnosticMessage(lang), lang)}>
                  {t.cta}
                </a>
              </div>
            </div>
            <figure className="h-panel">
              <figcaption className="h-panel__head">
                <span>{t.panel}</span>
                <span className="h-legend">
                  <i className="lg-base">base</i>
                  <i className="lg-up">upside</i>
                  <i className="lg-stress">stress</i>
                </span>
              </figcaption>
              <Forecast className="h-chart__viz" today={t.today} weekLabel={t.week} />
              <p className="h-panel__foot">{t.example}</p>
            </figure>
          </div>
        </section>

        {/* ¿Te suena? Lo que se dice un dueño antes de llamarnos */}
        <section className="c-section c-thoughts" aria-labelledby="thoughts-title">
          <div className="h-wrap">
            <Reveal>
              <h2 id="thoughts-title" className="c-big">
                {t.thoughtsTitle}
              </h2>
            </Reveal>
            <Reveal as="ul" className="c-thoughts__grid">
              {t.thoughts.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </Reveal>
            <Reveal>
              <p className="c-thoughts__out">{t.thoughtsOut}</p>
            </Reveal>
          </div>
        </section>

        {/* Antes y después: decidir con el saldo de hoy o con el pronóstico */}
        <section className="c-section c-blind" aria-labelledby="blind-title">
          <div className="h-wrap">
            <Reveal>
              <h2 id="blind-title" className="c-big">
                {t.blindA}
                <em>{t.blindB}</em>
              </h2>
            </Reveal>
            <div className="c-blind__pair">
              <Reveal className="c-card c-card--before">
                <p className="c-card__label">{t.beforeLabel}</p>
                <ul className="c-moves" aria-label={t.movesLabel}>
                  {t.moves.map(([label, amount]) => (
                    <li key={label}>
                      <span>{label}</span>
                      <b>{amount}</b>
                    </li>
                  ))}
                </ul>
                <p className="c-balance__k">{t.balanceK}</p>
                <p className="c-balance">{t.balance}</p>
                <p className="c-card__note">{t.beforeNote}</p>
              </Reveal>
              <Reveal className="c-card c-card--after">
                <p className="c-card__label">{t.afterLabel}</p>
                <Analyses lang={lang} />
              </Reveal>
            </div>
            <Reveal>
              <p className="c-blind__out">{t.blindOut}</p>
            </Reveal>
          </div>
        </section>

        {/* Lo que hacemos: piezas sueltas, cada empresa toma las que necesita */}
        <section className="c-section h-services" id="servicio" aria-labelledby="services-title">
          <div className="h-wrap">
            <Reveal>
              <h2 id="services-title" className="c-big">
                {t.servicesTitle}
              </h2>
              <p className="c-lead">{t.servicesLead}</p>
            </Reveal>
            <div className="h-services__grid">
              {SERVICE_CARDS[lang].map((c) => (
                <Reveal key={c.title} className="h-service h-service--art">
                  <div className="h-art" aria-hidden="true">
                    {c.art}
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  {c.cta && (
                    <a className="h-link" href="#contacto">
                      {t.talk}
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo arrancamos: una línea de tiempo, de la llamada al trabajo de fondo */}
        <section className="c-section c-time" id="como" aria-labelledby="steps-title">
          <div className="h-wrap">
            <Reveal>
              <h2 id="steps-title" className="c-big">
                {t.stepsTitle}
              </h2>
            </Reveal>
            <Reveal as="ol" className="c-time__line">
              {t.timeline.map((s, i) => (
                <li key={s.h} className={s.later ? "is-later" : undefined}>
                  <span className="c-time__tag">{s.when ?? `${t.step} ${i + 1}`}</span>
                  <i className="c-time__dot" aria-hidden="true" />
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </li>
              ))}
            </Reveal>
            <Reveal>
              <p className="c-time__note">{t.timeNote}</p>
            </Reveal>
          </div>
        </section>

        {/* Cómo se cotiza: dos tarjetas, el plan mensual al frente */}
        <section className="c-section c-price" aria-labelledby="pricing-title">
          <div className="h-wrap">
            <Reveal>
              <h2 id="pricing-title" className="c-big">
                {t.priceTitle}
              </h2>
              <p className="c-lead">{t.priceLead}</p>
            </Reveal>
            <div className="c-price__pair">
              <Reveal className="c-plan c-plan--main">
                <p className="c-plan__tag">{t.planTag}</p>
                <h3>{t.planTitle}</h3>
                <p>{t.planText}</p>
              </Reveal>
              <Reveal className="c-plan">
                <p className="c-plan__tag">{t.projectTag}</p>
                <h3>{t.projectTitle}</h3>
                <p>{t.projectText}</p>
              </Reveal>
            </div>
            <Reveal>
              <p className="c-price__note">{t.priceNote}</p>
            </Reveal>
          </div>
        </section>

        {/* Quién está detrás: un mosaico en vez de una lista */}
        <section className="c-section c-team" id="quien" aria-labelledby="team-title">
          <div className="h-wrap">
            <div className="c-team__grid">
              <Reveal className="c-tile c-tile--lead">
                <h2 id="team-title" className="c-tile__k">
                  {t.teamTitle}
                </h2>
                <p className="c-tile__big">{t.teamBig}</p>
                <p className="c-tile__foot">{t.teamFoot}</p>
              </Reveal>
              <Reveal className="c-tile c-tile--team">
                <p className="c-tile__k">{t.teamK}</p>
                <div className="c-faces" aria-hidden="true">
                  <i>DS</i>
                  <i>SS</i>
                  <i>SC</i>
                  <i className="is-more">+</i>
                </div>
                <ul className="c-people">
                  {PEOPLE.map(([n, r]) => (
                    <li key={n}>
                      <b>{n}</b>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                <p className="c-tile__small">{t.teamSmall}</p>
              </Reveal>
              <Reveal className="c-tile c-tile--files">
                <p className="c-tile__k">{t.filesK}</p>
                <ul className="c-files">
                  {t.files.map(([name, kind, type]) => (
                    <li key={name}>
                      <em className={`is-${type}`}>{kind}</em>
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
                <p className="c-tile__small">{t.filesSmall}</p>
              </Reveal>
              <Reveal className="c-tile c-tile--worked">
                <p className="c-tile__k">{t.workedK}</p>
                <ul className="c-tags">
                  {t.worked.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="c-tile c-tile--mentat">
                <p className="c-tile__name">Mentat</p>
                <p className="c-tile__soon">
                  {t.soon}
                  <i className="c-cursor" aria-hidden="true" />
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="h-section" aria-labelledby="faq-title">
          <div className="h-wrap h-split">
            <Reveal>
              <h2 id="faq-title" className="h-title">
                {t.faqTitle}
              </h2>
            </Reveal>
            <Faq lang={lang} />
          </div>
        </section>

        <section className="h-section h-contact" id="contacto" aria-labelledby="contact-title">
          <div className="h-wrap h-split">
            <Reveal>
              <h2 id="contact-title" className="h-title">
                {t.contactTitle}
              </h2>
              <p className="h-lead">{t.contactLead}</p>
              <p className="h-lead h-lead--small">
                {t.mailA}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </Reveal>
            <Diagnostic lang={lang} />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
