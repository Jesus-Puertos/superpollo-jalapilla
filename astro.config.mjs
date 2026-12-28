import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Dominio impreso en el volante de entregas. Cámbialo aquí o con la variable SITE_URL.
const site = process.env.SITE_URL || 'https://www.superpollosver.mx';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: (p) => !p.includes('/aviso-de-privacidad/') })],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
