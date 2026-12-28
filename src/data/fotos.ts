import type { ImageMetadata } from 'astro';

// Si existe src/assets/fotos/<nombre>.(png|jpg|webp) generada con ChatGPT, se usa esa.
// Si no, se usa la foto actual del negocio (actual-<nombre>.webp).
const todas = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.{png,jpg,jpeg,webp}', { eager: true });

// Mientras no exista la imagen propia, estas usan otra foto del negocio.
const RESPALDO: Record<string, string | undefined> = { portada: 'alitas', 'super-promocion': 'rostizado-entero', 'pollo-parrilla': 'papas' };

export function foto(nombre: string): ImageMetadata | undefined {
  const busca = (base: string) => Object.entries(todas).find(([ruta]) => new RegExp(`/${base}\\.(png|jpe?g|webp)$`).test(ruta))?.[1].default;
  return busca(nombre) ?? busca(`actual-${nombre}`) ?? (RESPALDO[nombre] ? busca(`actual-${RESPALDO[nombre]}`) : undefined);
}
