import type { MetadataRoute } from 'next';
import { ARTICLES, SITE_URL } from '@/lib/site';

/** Bump when static page content changes. Fixed so that rebuilds do not report false updates. */
const LAST_MODIFIED = new Date('2026-12-26');

const page = (path: string, priority: number, lastModified = LAST_MODIFIED): MetadataRoute.Sitemap[number] => ({
  url: `${SITE_URL}${path}`,
  lastModified,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page('/', 1),
    page('/hardware', 0.9),
    page('/ai-agents', 0.9),
    page('/electronics-agent-kit', 0.8),
    page('/insights', 0.7),
    ...ARTICLES.map((a) => page(`/insights/${a.slug}`, 0.6, new Date(a.date))),
    page('/about', 0.7),
    page('/contact', 0.8),
    page('/privacy', 0.2),
  ];
}
