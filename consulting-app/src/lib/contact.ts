import type { Lang } from "./i18n";

// WhatsApp de Consulting en formato internacional, solo dígitos (ej. "525512345678").
// Mismo número que WHATSAPP.consulting en js/contacto.js del sitio principal: cambiar los dos juntos.
// Si queda vacío, los botones abren un correo con el mismo mensaje ya escrito.
// La versión en inglés usa el mismo número, con el mensaje en inglés.
export const WHATSAPP = "529982140221";
export const CONTACT_EMAIL = "consulting@sipartners.com.mx";

const DIAGNOSTIC: Record<Lang, string> = {
  es: "Hola, vengo de sipartners.com.mx (SIP Consulting). Me gustaría agendar una llamada.",
  en: "Hi, I found you on sipartners.com.mx (SIP Consulting). I'd like to schedule a call.",
};
const SUBJECT: Record<Lang, string> = {
  es: "Contacto desde sipartners.com.mx",
  en: "Contact from sipartners.com.mx",
};

export const diagnosticMessage = (lang: Lang = "es") => DIAGNOSTIC[lang];
export const DIAGNOSTIC_MESSAGE = DIAGNOSTIC.es;

export function contactHref(message: string, lang: Lang = "es") {
  if (WHATSAPP) return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  const subject = encodeURIComponent(SUBJECT[lang]);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;
}

// Spread onto an <a>: WhatsApp opens in a new tab, mail stays in place.
export function contactLink(message: string, lang: Lang = "es") {
  return WHATSAPP
    ? { href: contactHref(message, lang), target: "_blank", rel: "noopener" }
    : { href: contactHref(message, lang) };
}
