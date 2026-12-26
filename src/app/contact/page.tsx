import type { Metadata } from 'next';
import { JsonLd, PageHead } from '@/components/Blocks';
import { EnquiryForm } from '@/components/EnquiryForm';
import { INTERESTS, type Interest } from '@/lib/enquiry';
import { COMPANY, SITE_URL } from '@/lib/site';

const DESCRIPTION =
  'Tell us about your hardware, firmware or AI automation project. A paragraph is enough to start. NDA available on request.';

export const metadata: Metadata = {
  title: 'Contact',
  description: DESCRIPTION,
  alternates: { canonical: '/contact' },
};

/** Short keys accepted in ?interest=. Anything else is ignored. */
const INTEREST_KEYS: ReadonlyMap<string, Interest> = new Map<string, Interest>([
  ['hardware', INTERESTS[0]],
  ['agents', INTERESTS[1]],
  ['product', INTERESTS[2]],
  ['eak', INTERESTS[3]],
]);

const NEXT_STEPS = [
  { n: '1', title: 'We read it', text: 'If something is unclear, we reply by email with questions.' },
  { n: '2', title: 'A discovery call', text: 'We talk through what you need, what exists already and what the limits are.' },
  { n: '3', title: 'A scoped proposal', text: 'You get a written scope to accept, change or decline.' },
] as const;

const contactPage = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contact ${COMPANY.name}`,
  description: DESCRIPTION,
  url: `${SITE_URL}/contact`,
  mainEntity: {
    '@type': 'Organization',
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: SITE_URL,
    email: COMPANY.email,
    telephone: COMPANY.phone,
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string | string[] }>;
}) {
  const { interest } = await searchParams;
  const initialInterest = typeof interest === 'string' ? INTEREST_KEYS.get(interest) : undefined;

  return (
    <>
      <JsonLd data={contactPage} />

      <PageHead refTag="J1 / Contact" sheet="Enquiry" title="Tell us what you’re building.">
        <p>A paragraph is enough. We reply by email. If you need an NDA before sharing details, one is available on request.</p>
      </PageHead>

      <section className="sec sec--tight sec--rule">
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <EnquiryForm key={initialInterest ?? 'default'} initialInterest={initialInterest} />
            </div>

            <div style={{ display: 'grid', gap: '3rem', alignContent: 'start' }}>
              <div>
                <h2 className="h3" style={{ marginBottom: '1rem' }}>
                  Contact details
                </h2>
                <dl className="dl">
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Registered office</dt>
                    <dd>
                      {COMPANY.addressLines.map((l) => (
                        <span key={l} style={{ display: 'block' }}>
                          {l}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt>CIN</dt>
                    <dd style={{ overflowWrap: 'anywhere' }}>{COMPANY.cin}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="h3" style={{ marginBottom: '1rem' }}>
                  What happens next
                </h2>
                <ol className="gates">
                  {NEXT_STEPS.map((s) => (
                    <li key={s.n}>
                      <span className="g" aria-hidden="true">
                        {s.n}
                      </span>
                      <h3 style={{ fontSize: '1.0625rem', fontWeight: 650, lineHeight: 1.25 }}>{s.title}</h3>
                      <p className="muted">{s.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
