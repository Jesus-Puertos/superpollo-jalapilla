// Pedido compartido entre páginas. Solo guarda qué producto y cuántos, en este navegador.
export type Cantidades = Record<string, number>;
const CLAVE = 'super-pollo-pedido';
export const TOPE = 20;

export function leer(): Cantidades {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '{}');
    if (!v || typeof v !== 'object') return {};
    return Object.fromEntries(Object.entries(v).filter(([, n]) => Number.isInteger(n) && n > 0 && n <= TOPE)) as Cantidades;
  } catch {
    return {};
  }
}

export function sumar(id: string, d: number): Cantidades {
  const c = leer();
  const n = Math.min(TOPE, Math.max(0, (c[id] ?? 0) + d));
  if (n) c[id] = n;
  else delete c[id];
  try { localStorage.setItem(CLAVE, JSON.stringify(c)); } catch { /* sin almacenamiento, sigue en memoria de la página */ }
  dispatchEvent(new CustomEvent<Cantidades>('pedido', { detail: c }));
  return c;
}
