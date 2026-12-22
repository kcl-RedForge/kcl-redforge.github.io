import type { APIRoute } from 'astro';
import { url } from '../lib/url';

// Add a line here when the site gets a new page.
const pages = ['', 'projects/', 'team/', 'sponsors/'];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
      .map((p) => `  <url><loc>${new URL(url(p), site)}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
