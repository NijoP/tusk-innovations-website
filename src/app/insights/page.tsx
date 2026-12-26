import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, JsonLd, PageHead } from '@/components/Blocks';
import { ARTICLES, SITE_URL, formatDate } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Engineering notes on electronics design tools, software architecture in Rust, and using AI where the output has to be verified.',
  alternates: { canonical: '/insights' },
};

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
  ],
};

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />

      <PageHead refTag="U4 / Insights" sheet="Sheet 5 of 6" title="Notes from the bench.">
        <p>How we build Electronics Agent Kit, and what we have learnt about checking the work of AI.</p>
      </PageHead>

      <section style={{ paddingBottom: 'var(--sec)' }}>
        <div className="wrap">
          <ul className="posts">
            {ARTICLES.map((a) => (
              <li key={a.slug} className="rv">
                <Link href={`/insights/${a.slug}`}>
                  <span className="mono muted">
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                    <br />
                    {a.topic}
                  </span>
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    <h2 className="h3">{a.title}</h2>
                    <p>{a.excerpt}</p>
                  </div>
                  <span className="mono muted">{a.minutes} min</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
