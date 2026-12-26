import { NextResponse } from 'next/server';
import { getAllBlogs } from '@/lib/server/client/blogApi';
import { getAllSnippets } from '@/lib/server/client/api';

export const revalidate = 300;

const BASE = 'https://themancode.vercel.app';
const slugify = (s) => s.toLowerCase().replace(/\s+/g, '-');

export async function GET() {
  const today = new Date().toISOString().split('T')[0];
  const pages = [
    { path: '/', changefreq: 'weekly', priority: 1.0 },
    { path: '/projects', changefreq: 'monthly', priority: 0.8 },
    { path: '/blog', changefreq: 'weekly', priority: 0.8 },
    { path: '/snippets', changefreq: 'monthly', priority: 0.7 },
    { path: '/resume', changefreq: 'monthly', priority: 0.6 },
    { path: '/contact', changefreq: 'yearly', priority: 0.6 },
  ];
  try {
    const blogs = await getAllBlogs();
    for (const b of blogs) {
      pages.push({ path: `/blog/${slugify(b.category)}/${b.slug}`, changefreq: 'monthly', priority: 0.7 });
    }
  } catch {}
  try {
    const data = await getAllSnippets();
    for (const [category, sections] of Object.entries(data)) {
      pages.push({ path: `/snippets/${slugify(category)}`, changefreq: 'monthly', priority: 0.6 });
      for (const section of Object.keys(sections)) {
        pages.push({ path: `/snippets/${slugify(category)}/${slugify(section)}`, changefreq: 'monthly', priority: 0.6 });
      }
    }
  } catch {}
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${BASE}${p.path}</loc><lastmod>${today}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>`;
  return new NextResponse(sitemap, { headers: { 'Content-Type': 'application/xml' } });
}
