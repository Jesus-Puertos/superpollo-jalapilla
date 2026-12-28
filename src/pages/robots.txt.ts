import type { APIRoute } from 'astro';

// Buscadores y asistentes de IA (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Google-Extended…) entran por la regla general.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
