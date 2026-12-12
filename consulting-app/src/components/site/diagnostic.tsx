"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP, contactLink } from "@/lib/contact";
import { track } from "@/lib/track";
import type { Lang } from "@/lib/i18n";

// "Tu caso en un minuto": la misma mecánica que "Ubica tu nivel" en la página de SIP.
// Una pregunta a la vez; al final dice por dónde empezaríamos y abre WhatsApp con el caso
// escrito. No se guarda nada en el sitio: las respuestas solo viajan en ese mensaje.

type Option = { label: string; line: string; start?: string };
type Question = { key: string; q: string; hint?: string; options: Option[] };

const QUESTIONS_ES: Question[] = [
  {
    key: "dolor",
    q: "¿Qué te preocupa más hoy?",
    options: [
      { label: "No sé si me va a alcanzar el dinero", line: "no saber si va a alcanzar el dinero", start: "caja" },
      { label: "Vendo bien, pero no veo las utilidades", line: "vender bien pero no ver utilidades", start: "margen" },
      { label: "No entiendo mis estados financieros", line: "no entender los estados financieros", start: "estados" },
      { label: "Quiero crecer o abrir otra sucursal", line: "crecer o abrir otra sucursal", start: "plan" },
      { label: "Voy a buscar inversión o crédito", line: "buscar inversión o crédito", start: "capital" },
    ],
  },
  {
    key: "hoy",
    q: "¿Cómo sabes hoy cómo va tu empresa?",
    options: [
      { label: "Veo el saldo del banco", line: "el saldo del banco" },
      { label: "Mi contador me manda reportes", line: "los reportes del contador" },
      { label: "Tengo un Excel propio", line: "un Excel propio" },
      { label: "Tengo tableros y reportes", line: "tableros y reportes" },
    ],
  },
  {
    key: "ventas",
    q: "¿Cuánto vende tu empresa al año?",
    options: [
      { label: "Menos de $10M", line: "menos de $10M MXN" },
      { label: "$10M a $50M", line: "$10M a $50M MXN" },
      { label: "$50M a $100M", line: "$50M a $100M MXN" },
      { label: "Más de $100M", line: "más de $100M MXN" },
    ],
  },
  {
    key: "equipo",
    q: "¿Cuántas personas trabajan ahí?",
    options: [
      { label: "1 a 10", line: "1 a 10" },
      { label: "11 a 50", line: "11 a 50" },
      { label: "51 a 200", line: "51 a 200" },
      { label: "Más de 200", line: "más de 200" },
    ],
  },
  {
    key: "contador",
    q: "¿Quién lleva tu contabilidad?",
    options: [
      { label: "Un contador interno", line: "contador interno" },
      { label: "Un despacho externo", line: "despacho externo" },
      { label: "Nadie todavía", line: "nadie todavía" },
    ],
  },
];

const STARTS_ES: Record<string, { title: string; why: string }> = {
  caja: {
    title: "Efectivo y pronóstico de caja",
    why: "Armamos el pronóstico de las próximas semanas para que veas venir los meses apretados y decidas a tiempo.",
  },
  margen: {
    title: "Márgenes y precios",
    why: "Vemos qué productos, clientes o sucursales dejan dinero y cuáles se lo comen, para que las ventas se vuelvan utilidad.",
  },
  estados: {
    title: "Estados financieros y cierre",
    why: "Ordenamos tus estados financieros y te los explicamos cada mes en palabras simples, para que sepas qué está pasando.",
  },
  plan: {
    title: "Proyecciones y presupuesto",
    why: "Antes de crecer, proyectamos cuánto cuesta, cuánto deja y cuándo se paga, para que la decisión salga de los números.",
  },
  capital: {
    title: "Listo para levantar capital",
    why: "Dejamos el modelo, las métricas y la información en orden antes de sentarte con un inversionista o un banco.",
  },
};

// En inglés: mismas preguntas; las ventas van en pesos con su equivalente aproximado en dólares.
const QUESTIONS_EN: Question[] = [
  {
    key: "dolor",
    q: "What worries you most today?",
    options: [
      { label: "I don't know if the money will last", line: "not knowing if the money will last", start: "caja" },
      { label: "I sell well, but I don't see the profit", line: "selling well but not seeing the profit", start: "margen" },
      { label: "I don't understand my financial statements", line: "not understanding the financial statements", start: "estados" },
      { label: "I want to grow or open another location", line: "growing or opening another location", start: "plan" },
      { label: "I'm going to look for investment or a loan", line: "looking for investment or a loan", start: "capital" },
    ],
  },
  {
    key: "hoy",
    q: "How do you know how your company is doing today?",
    options: [
      { label: "I check the bank balance", line: "the bank balance" },
      { label: "My accountant sends me reports", line: "the accountant's reports" },
      { label: "I have my own spreadsheet", line: "my own spreadsheet" },
      { label: "I have dashboards and reports", line: "dashboards and reports" },
    ],
  },
  {
    key: "ventas",
    q: "What are your company's annual sales?",
    options: [
      { label: "Under MX$10M (about US$500K)", line: "under MX$10M (about US$500K)" },
      { label: "MX$10M to MX$50M (US$500K to 2.5M)", line: "MX$10M to MX$50M (US$500K to 2.5M)" },
      { label: "MX$50M to MX$100M (US$2.5M to 5M)", line: "MX$50M to MX$100M (US$2.5M to 5M)" },
      { label: "Over MX$100M (about US$5M)", line: "over MX$100M (about US$5M)" },
    ],
  },
  {
    key: "equipo",
    q: "How many people work there?",
    options: [
      { label: "1 to 10", line: "1 to 10" },
      { label: "11 to 50", line: "11 to 50" },
      { label: "51 to 200", line: "51 to 200" },
      { label: "More than 200", line: "more than 200" },
    ],
  },
  {
    key: "contador",
    q: "Who handles your accounting?",
    options: [
      { label: "An in-house accountant", line: "in-house accountant" },
      { label: "An outside accounting firm", line: "outside accounting firm" },
      { label: "No one yet", line: "no one yet" },
    ],
  },
];

const STARTS_EN: Record<string, { title: string; why: string }> = {
  caja: {
    title: "Cash and cash forecast",
    why: "We build a forecast for the coming weeks so you see tight months coming and decide in time.",
  },
  margen: {
    title: "Margins and pricing",
    why: "We look at which products, clients or locations make money and which ones eat it, so your sales turn into profit.",
  },
  estados: {
    title: "Financial statements and close",
    why: "We put your financial statements in order and walk you through them every month in plain words, so you know what's going on.",
  },
  plan: {
    title: "Projections and budget",
    why: "Before you grow, we project what it costs, what it brings in and when it pays off, so the decision comes from the numbers.",
  },
  capital: {
    title: "Ready to raise capital",
    why: "We get your model, metrics and information in order before you sit down with an investor or a bank.",
  },
};

const T = {
  es: {
    questions: QUESTIONS_ES,
    starts: STARTS_ES,
    form: "Tu caso en un minuto",
    done: "Listo",
    count: (i: number, n: number) => `Pregunta ${i} de ${n}`,
    who: "¿Con quién hablamos?",
    hint: "Para saber a quién saludamos. Nada más.",
    name: "Tu nombre",
    company: "Tu empresa",
    see: "Ver por dónde empezamos",
    startK: "Empezaríamos por",
    sendWa: "Mandar mi caso por WhatsApp",
    sendMail: "Mandar mi caso por correo",
    fine: "Es una primera idea. En la llamada lo vemos con calma.",
    back: "Atrás",
    reset: "Volver a empezar",
    next: "Siguiente",
    none: "sin respuesta",
    hello: (name: string, company: string) =>
      `Hola${name ? `, soy ${name}` : ""}${company ? ` de ${company}` : ""}. Hice el cuestionario de sipartners.com.mx (SIP Consulting).`,
    startLine: (title: string) => `Empezaríamos por: ${title.toLowerCase()}.`,
    rows: ["Lo que más me preocupa: ", "Hoy veo cómo va la empresa con: ", "Ventas al año: ", "Personas en la empresa: ", "Contabilidad: "],
  },
  en: {
    questions: QUESTIONS_EN,
    starts: STARTS_EN,
    form: "Your case in a minute",
    done: "Done",
    count: (i: number, n: number) => `Question ${i} of ${n}`,
    who: "Who are we talking to?",
    hint: "So we know who to say hi to. That's all.",
    name: "Your name",
    company: "Your company",
    see: "See where we'd start",
    startK: "We'd start with",
    sendWa: "Send my case on WhatsApp",
    sendMail: "Send my case by email",
    fine: "This is a first idea. We'll go over it calmly on the call.",
    back: "Back",
    reset: "Start over",
    next: "Next",
    none: "no answer",
    hello: (name: string, company: string) =>
      `Hi${name ? `, I'm ${name}` : ""}${company ? ` from ${company}` : ""}. I took the quiz on sipartners.com.mx (SIP Consulting).`,
    startLine: (title: string) => `We'd start with: ${title.toLowerCase()}.`,
    rows: ["What worries me most: ", "How I track the company today: ", "Annual sales: ", "People in the company: ", "Accounting: "],
  },
};

const TOTAL = QUESTIONS_ES.length + 1;

export function Diagnostic({ lang = "es" }: { lang?: Lang }) {
  const t = T[lang];
  const QUESTIONS = t.questions;
  const STARTS = t.starts;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Option>>({});
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [done, setDone] = useState(false);
  const byPointer = useRef(false);
  const started = useRef(false); // para medir solo la primera respuesta
  const card = useRef<HTMLFormElement>(null);

  // al cambiar de pregunta, el foco va a su primera opción (o a la elegida)
  useEffect(() => {
    if (step === 0 && !done) return;
    const el = card.current?.querySelector<HTMLElement>(done ? ".d-result" : "input:checked, input");
    el?.focus({ preventScroll: true });
  }, [step, done]);

  const pick = (key: string, o: Option, i: number) => {
    setAnswers((a) => ({ ...a, [key]: o }));
    if (!started.current) {
      started.current = true;
      track("cuestionario_inicio", { cuestionario: "diagnostico_consulting" });
    }
    if (!byPointer.current) return;
    setTimeout(() => setStep((s) => (s === i ? i + 1 : s)), 220);
  };

  const start = STARTS[answers.dolor?.start ?? "estados"];
  const R = t.rows;
  const lines = [
    t.hello(name, company),
    t.startLine(start.title),
    "",
    `${R[0]}${answers.dolor?.line ?? t.none}`,
    `${R[1]}${answers.hoy?.line ?? t.none}`,
    `${R[2]}${answers.ventas?.line ?? t.none}`,
    `${R[3]}${answers.equipo?.line ?? t.none}`,
    `${R[4]}${answers.contador?.line ?? t.none}`,
  ];

  const reset = () => {
    setAnswers({});
    setName("");
    setCompany("");
    setDone(false);
    setStep(0);
  };

  const current = QUESTIONS[step];
  const answered = current ? !!answers[current.key] : true;

  return (
    <form
      ref={card}
      className="d-quiz"
      aria-label={t.form}
      noValidate
      onPointerDown={() => (byPointer.current = true)}
      onKeyDown={(e) => {
        byPointer.current = false;
        if (e.key === "Enter" && (e.target as HTMLInputElement).type === "radio" && answered) {
          e.preventDefault();
          setStep((s) => s + 1);
        }
      }}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        track("cuestionario_fin", { cuestionario: "diagnostico_consulting", resultado: answers.dolor?.start ?? "estados" });
      }}
    >
      <div className="d-quiz__bar" aria-hidden="true">
        <i style={{ width: `${((done ? TOTAL : step + 1) / TOTAL) * 100}%` }} />
      </div>
      <p className="d-quiz__count" aria-live="polite">
        {done ? t.done : t.count(step + 1, TOTAL)}
      </p>

      {!done && current && (
        <fieldset className="d-q" key={current.key}>
          <legend>{current.q}</legend>
          <div className="d-q__opts">
            {current.options.map((o) => (
              <label key={o.label}>
                <input
                  type="radio"
                  name={current.key}
                  checked={answers[current.key]?.label === o.label}
                  onChange={() => pick(current.key, o, step)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!done && !current && (
        <fieldset className="d-q">
          <legend>{t.who}</legend>
          <p className="d-q__hint">{t.hint}</p>
          <input className="d-q__text" aria-label={t.name} autoComplete="given-name" maxLength={60} placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} />
          <input className="d-q__text" aria-label={t.company} autoComplete="organization" maxLength={80} placeholder={t.company} value={company} onChange={(e) => setCompany(e.target.value)} />
          <button type="submit" className="h-btn h-btn--solid d-q__go">
            {t.see}
          </button>
        </fieldset>
      )}

      {done && (
        <div className="d-result" tabIndex={-1}>
          <p className="d-result__k">{t.startK}</p>
          <h3>{start.title}</h3>
          <p>{start.why}</p>
          <a className="h-btn h-btn--solid" {...contactLink(lines.join("\n"), lang)}>
            {WHATSAPP ? t.sendWa : t.sendMail}
          </a>
          <p className="d-result__fine">{t.fine}</p>
        </div>
      )}

      <div className="d-quiz__nav">
        {!done && step > 0 && (
          <button type="button" className="d-quiz__back" onClick={() => setStep((s) => s - 1)}>
            {t.back}
          </button>
        )}
        {done && (
          <button type="button" className="d-quiz__back" onClick={reset}>
            {t.reset}
          </button>
        )}
        {!done && current && (
          <button type="button" className="d-quiz__next" disabled={!answered} onClick={() => setStep((s) => s + 1)}>
            {t.next}
          </button>
        )}
      </div>
    </form>
  );
}
