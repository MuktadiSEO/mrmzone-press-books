import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { books } from '../data/books';
import { SITE } from '../config';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const today = new Date().toISOString().slice(0, 10);
  const urls: { loc: string; lastmod: string }[] = [
    ...['', '/books', '/free-puzzles', '/blog', '/about', '/contact', '/privacy-policy'].map((p) => ({ loc: SITE.url + p, lastmod: today })),
    ...books.map((b) => ({ loc: `${SITE.url}/books/${b.slug}`, lastmod: today })),
    ...posts.map((p) => ({ loc: `${SITE.url}/blog/${p.id}`, lastmod: (p.data.updated ?? p.data.date).toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
