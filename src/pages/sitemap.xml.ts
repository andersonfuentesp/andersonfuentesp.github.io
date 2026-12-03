import type { APIRoute } from 'astro';
import { sitemapRoutes } from '../data/routes';

// Sitemap estático con las versiones ES/EN de cada página enlazadas entre sí (hreflang).
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://andersonfuentesp.github.io');
  const url = (path: string) => new URL(path, base).href;

  const entries = sitemapRoutes.flatMap((r) =>
    (['es', 'en'] as const).map(
      (lang) => `  <url>
    <loc>${url(r.path[lang])}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${url(r.path.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(r.path.en)}"/>
  </url>`,
    ),
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
