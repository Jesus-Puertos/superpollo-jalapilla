import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Dirección pública para canonical, sitemap y vista previa al compartir.
// Vercel entrega el dominio de producción; al conectar uno propio se actualiza en el siguiente despliegue.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercel ? `https://${vercel}` : 'https://superpollo-jalapilla.vercel.app');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: (p) => !p.includes('/aviso-de-privacidad/') })],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
