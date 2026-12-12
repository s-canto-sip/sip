// Medición de Consulting: usa window.sipTrack de /js/medicion.js (el mismo archivo del sitio
// principal, que cada layout carga). Si no está cargado, por ejemplo en `npm run dev`, no hace nada.
// Nunca mandar aquí nombres, mensajes ni montos.
type Params = Record<string, string>;

declare global {
  interface Window {
    sipTrack?: (name: string, params?: Params) => void;
  }
}

export function track(name: string, params: Params = {}) {
  if (typeof window !== "undefined") window.sipTrack?.(name, params);
}
