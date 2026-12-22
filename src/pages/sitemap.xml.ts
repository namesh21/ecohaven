import type { APIRoute } from 'astro';
import type { RouteKey } from '../data/types';
import { routes } from '../data/routes';
import { getPage } from '../data';

// Mapa del sitio con las dos versiones de idioma de cada página (sin páginas noindex).
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://ecohaven-seven.vercel.app');
  const abs = (p: string) => new URL(p, base).href;
  const keys = (Object.keys(routes) as RouteKey[]).filter((k) => k === 'home' || !getPage('es', k)?.noindex);
  const urls = keys.flatMap((k) =>
    (['es', 'en'] as const).map((lang) => `  <url>
    <loc>${abs(routes[k][lang])}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${abs(routes[k].es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(routes[k].en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(routes[k].es)}"/>
  </url>`),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
