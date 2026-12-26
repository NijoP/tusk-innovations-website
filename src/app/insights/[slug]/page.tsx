import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, JsonLd } from '@/components/Blocks';
import { ARTICLES, COMPANY, SITE_URL, formatDate } from '@/lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  // A page-level openGraph object replaces the layout's, so carry its images over.
  const { openGraph } = await parent;
  const path = `/insights/${article.slug}`;

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      url: path,
      siteName: COMPANY.name,
      publishedTime: article.date,
      images: openGraph?.images,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const url = `${SITE_URL}/insights/${article.slug}`;
  const others = ARTICLES.filter((a) => a.slug !== article.slug);
  const organisation = { '@type': 'Organization', name: COMPANY.name, url: SITE_URL };

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
            { '@type': 'ListItem', position: 3, name: article.title, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          author: organisation,
          publisher: organisation,
          mainEntityOfPage: url,
        }}
      />

      <article className="phead">
        <div className="wrap">
          <header className="phead-in">
            <Link href="/insights" className="link" style={{ justifySelf: 'start' }}>
              <span aria-hidden="true">←</span> All insights
            </Link>
            <span className="tag">{article.topic}</span>
            <h1 className="h1">{article.title}</h1>
            <p className="mono muted">
              <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.minutes} min · Tusk Innovations
              engineering
            </p>
          </header>
          <div className="article" style={{ marginTop: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            <div className="prose">
              <p>{article.excerpt}</p>
              {article.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </article>

      <section className="sec sec--tight sec--paper">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: '2rem' }}>
            More from the bench
          </h2>
          <ul className="posts">
            {others.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`}>
                  <span className="mono muted">
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                    <br />
                    {a.topic}
                  </span>
                  <h3 className="h3">{a.title}</h3>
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
