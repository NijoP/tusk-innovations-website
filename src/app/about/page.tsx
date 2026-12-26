import type { Metadata } from 'next';
import Link from 'next/link';
import { CredentialRegister, CtaBand, JsonLd, PageHead } from '@/components/Blocks';
import { COMPANY, SITE_URL, TENETS } from '@/lib/site';

const DESCRIPTION =
  'An independent AI and electronics engineering company in Thiruvananthapuram, Kerala. Our mission, how we work, and our selections and registrations.';

export const metadata: Metadata = {
  title: 'Company',
  description: DESCRIPTION,
  alternates: { canonical: '/about' },
};

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Company', item: `${SITE_URL}/about` },
  ],
};

const aboutPage = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: `About ${COMPANY.name}`,
  description: DESCRIPTION,
  url: `${SITE_URL}/about`,
  mainEntity: {
    '@type': 'Organization',
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: SITE_URL,
    email: COMPANY.email,
    telephone: COMPANY.phone,
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={aboutPage} />

      <PageHead refTag="U5 / Company" sheet="Sheet 6 of 6" title="An independent engineering company.">
        <p>
          Tusk Innovations is the public brand of {COMPANY.legalName}. We are an independent AI and electronics
          engineering company, headquartered in Thiruvananthapuram, Kerala, India.
        </p>
      </PageHead>

      <section className="sec sec--rule">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">REF / Purpose</span>
            <h2 className="h2">What we are working towards</h2>
            <p className="lede muted">Electronics are hard to design and harder to get made. We want to change that.</p>
          </div>
          <div className="split rv">
            <div className="panel">
              <span className="tag">Mission</span>
              <h3 className="h2">Make hardware creation accessible</h3>
              <p className="muted">
                We want to remove the friction of designing and fabricating electronics. That means bringing AI agents,
                deterministic verification and modern systems engineering into one workspace.
              </p>
            </div>
            <div className="panel panel--mask on-dark">
              <span className="tag">Vision</span>
              <h3 className="h2">Hardware as approachable as software</h3>
              <p className="muted">
                A world where reliable hardware engineering is as accessible, verifiable and fast as deploying cloud
                software.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">U1–U2 / Practices</span>
            <h2 className="h2">Two practices, one discipline</h2>
            <p className="lede muted">
              A circuit board and a team of AI agents need the same things: clear limits, checks and a record of what
              changed.
            </p>
          </div>
          <div className="grid-2 rv">
            <div className="cell">
              <span className="mono">U1</span>
              <h3 className="h3">Hardware and embedded engineering</h3>
              <p className="muted">
                We design circuits, boards and firmware. We also build Electronics Agent Kit, our open-source prototype
                of an electronics workstation where agents propose and deterministic engines verify.
              </p>
              <p>
                <Link href="/hardware" className="link">
                  See the hardware practice <span className="arr" aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
            <div className="cell">
              <span className="mono">U2</span>
              <h3 className="h3">AI agents for sales and operations</h3>
              <p className="muted">
                We apply the same discipline to AI agents that run sales and operations for growing businesses. Each
                agent has a narrow job and hard limits. Anything irreversible waits for a person.
              </p>
              <p>
                <Link href="/ai-agents" className="link">
                  See the agents practice <span className="arr" aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--mask">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">R1–R3 / Principles</span>
            <h2 className="h2">How we work</h2>
            <p className="lede muted">Three rules that apply to both practices.</p>
          </div>
          <ol className="tenets rv">
            {TENETS.map((t) => (
              <li key={t.n}>
                <span className="mono">{t.n}</span>
                <h3 className="h3">{t.title}</h3>
                <p className="muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--paper" id="recognition">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">TP1–TP5 / Recognition</span>
            <h2 className="h2">Selections and registrations</h2>
            <div className="stack-gap muted">
              <p>
                Selections are programmes that chose the company: the NVIDIA Inception Program and the Kerala Startup
                Mission Idea Grant.
              </p>
              <p>
                Registrations are statutory facts: DPIIT startup recognition, incorporation with the Ministry of
                Corporate Affairs, and registration with Kerala Startup Mission.
              </p>
            </div>
          </div>
          <div className="rv">
            <CredentialRegister />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap two-col">
          <div className="stack-gap">
            <span className="tag">DOC / Details</span>
            <h2 className="h2">Company details</h2>
          </div>
          <dl className="dl rv">
            <div>
              <dt>Legal name</dt>
              <dd>{COMPANY.legalName}</dd>
            </div>
            <div>
              <dt>CIN</dt>
              <dd style={{ overflowWrap: 'anywhere' }}>{COMPANY.cin}</dd>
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
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
