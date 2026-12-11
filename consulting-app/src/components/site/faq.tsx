import type { Lang } from "@/lib/i18n";
import { Reveal } from "./reveal";

// Native <details> so it works without JS, stays keyboard-accessible, and keeps the
// answers in the initial HTML where crawlers can read them.
export const FAQ_ITEMS: Record<Lang, { q: string; a: string }[]> = {
  es: [
    {
      q: "¿Cuánto cuesta?",
      a: "Depende del alcance. Preferimos trabajar con un plan mensual, que da acompañamiento continuo; también hacemos proyectos cuando hay un objetivo con fecha. El monto sale de la primera llamada, una vez que entendemos tu empresa. Cotizar antes sería inventar.",
    },
    {
      q: "¿En qué se diferencia de mi contador?",
      a: "Tu contador registra lo que ya pasó y te mantiene en cumplimiento. Nosotros usamos esa información para decidir lo que sigue: a dónde va la caja las próximas 13 semanas, qué margen aguanta la siguiente contratación, qué escenario resiste. Son papeles distintos y se complementan.",
    },
    {
      q: "¿Reemplazan a mi equipo de contabilidad?",
      a: "No. Trabajamos encima de él y, en general, lo hacemos rendir más: cuando el cierre tiene una fecha fija y un destino claro, la contabilidad deja de ser un trámite y se vuelve insumo de decisión.",
    },
    {
      q: "¿Qué tan rápido se ve algo?",
      a: "Desde el primer mes ves avances concretos. El trabajo de fondo toma unos tres meses: es lo que lleva recibir tu información, entenderla y procesarla. No hay plazo forzoso, pero ese es el tiempo que recomendamos.",
    },
    {
      q: "¿Para qué tamaño de empresa es?",
      a: "Para empresas que ya tienen operación, nómina y decisiones financieras de peso, pero todavía no justifican un CFO de tiempo completo. Si tus decisiones de caja ya no caben en una hoja de cálculo, es el momento.",
    },
  ],
  en: [
    {
      q: "How much does it cost?",
      a: "It depends on the scope. We prefer to work on a monthly plan, which gives you ongoing support; we also take on projects when there's a goal with a deadline. The amount comes out of the first call, once we understand your company. Quoting before that would be guessing.",
    },
    {
      q: "How is this different from my accountant?",
      a: "Your accountant records what already happened and keeps you compliant with the tax authority. We use that information to decide what comes next: where your cash is heading over the next 13 weeks, what margin can absorb the next hire, which scenario holds up. They're different roles and they complement each other.",
    },
    {
      q: "Do you replace my accounting team?",
      a: "No. We work on top of it and, in general, help it deliver more: when the monthly close has a fixed date and a clear purpose, accounting stops being paperwork and becomes input for decisions.",
    },
    {
      q: "How soon will I see results?",
      a: "You'll see concrete progress from the first month. The deeper work takes about three months: that's how long it takes to receive your information, understand it and process it. There's no minimum term, but that's the time we recommend.",
    },
    {
      q: "What size of company is it for?",
      a: "For companies that already have operations, payroll and financial decisions that matter, but can't yet justify a full-time CFO. If your cash decisions no longer fit in a spreadsheet, it's time.",
    },
  ],
};

// Compatibilidad: la versión en español.
export const faqItems = FAQ_ITEMS.es;

export function Faq({ lang = "es" }: { lang?: Lang }) {
  return (
    <div className="faq">
      {FAQ_ITEMS[lang].map((it) => (
        <Reveal key={it.q} className="faq-item">
          <details>
            <summary>
              <span>{it.q}</span>
              <i aria-hidden="true" />
            </summary>
            <p>{it.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
