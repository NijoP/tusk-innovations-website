import Link from 'next/link';
import type { ReactNode } from 'react';
import { CREDENTIALS, FAQS } from '@/lib/site';
import { Process } from './Motion';

/** Renders JSON-LD safely: "<" is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function PageHead({
  refTag,
  sheet,
  title,
  children,
  aside,
  scene,
}: {
  refTag: string;
  sheet: string;
  title: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
  scene?: ReactNode;
}) {
  return (
    <section className="phead">
      <div className="wrap phead-in">
        <div className="hero-meta">
          <span className="tag">{refTag}</span>
          <span className="tag tag--bare">{sheet}</span>
        </div>
        <div className={scene ? 'hero-grid' : undefined}>
          <h1 className="h1">{title}</h1>
          {scene}
          <div className="phead-row">
            <div className="lede lede--wide">{children}</div>
            {aside}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = 'Tell us what you’re building.',
  text = 'A paragraph is enough to start. We’ll reply with questions, not a sales deck.',
  tag = 'J1 / Connect',
}: {
  title?: string;
  text?: string;
  tag?: string;
}) {
  return (
    <section className="band">
      <div className="wrap band-in">
        <div className="stack-gap">
          <span className="tag">{tag}</span>
          <h2 className="h1">{title}</h2>
        </div>
        <div className="stack-gap">
          <p className="lede">{text}</p>
          <Link href="/contact" className="btn">
            Start a project <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The delivery process drawn as a six-layer board stackup. Pure HTML: no JS needed. */
export function Stackup() {
  return <Process />;
}

export function Faq({ items = FAQS }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CredentialRegister() {
  return (
    <ul className="register">
      {CREDENTIALS.map((c) => (
        <li key={c.id} className="cert" id={c.id}>
          <div className="stack-gap" style={{ gap: '0.9rem' }}>
            <div className="cert-top" style={{ width: '100%' }}>
              <span className="tag">{c.kind}</span>
            </div>
            <h3 className="h3">{c.title}</h3>
            <p>{c.description}</p>
          </div>
          <div className="cert-foot">
            <span className="mono">{c.detail}</span>
            <a className="link" href={c.href} target="_blank" rel="noopener noreferrer">
              {c.body.split(',')[0]} <span className="arr" aria-hidden="true">↗</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
