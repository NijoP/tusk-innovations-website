import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, JsonLd, PageHead, Stackup } from '@/components/Blocks';
import { Scene } from '@/components/Scene';
import { COMPANY, HARDWARE_SERVICES, SITE_URL, TENETS } from '@/lib/site';

const DESCRIPTION =
  'Electronics design and embedded engineering: schematics, multi-layer PCB layout, firmware, DFM review, prototype bring-up and manufacturing hand-off.';

export const metadata: Metadata = {
  title: 'Hardware design & embedded engineering',
  description: DESCRIPTION,
  alternates: { canonical: '/hardware' },
};

const DELIVERABLES = [
  {
    ref: 'D1',
    title: 'Fabrication files',
    text: 'Gerber RS-274X and drill files, in the formats board houses accept as standard.',
  },
  {
    ref: 'D2',
    title: 'Assembly files',
    text: 'A bill of materials with alternates, and centroid data for pick-and-place.',
  },
  {
    ref: 'D3',
    title: 'Source repositories',
    text: 'Firmware, drivers and design sources, handed over as plain, readable source.',
  },
  {
    ref: 'D4',
    title: 'Documentation',
    text: 'Schematics, architecture notes and test results, so another engineer can pick the work up.',
  },
] as const;

const SINGLE_STAGES = [
  { ref: 'S1', text: 'Schematic design' },
  { ref: 'S2', text: 'PCB layout' },
  { ref: 'S3', text: 'Embedded firmware' },
  { ref: 'S4', text: 'DFM review' },
] as const;

const COMPLETE_PRODUCT = [
  { ref: 'P1', text: 'Requirements and architecture' },
  { ref: 'P2', text: 'Circuits, boards and firmware' },
  { ref: 'P3', text: 'Companion software and integrations' },
  { ref: 'P4', text: 'Prototype, test and hand-over' },
] as const;

const OWNERSHIP = TENETS.find((t) => t.title === 'No lock-in');

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Hardware', item: `${SITE_URL}/hardware` },
  ],
};

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Hardware design and embedded engineering',
  serviceType: 'Electronics design',
  description: DESCRIPTION,
  url: `${SITE_URL}/hardware`,
  provider: { '@type': 'Organization', name: COMPANY.name, legalName: COMPANY.legalName, url: SITE_URL },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Hardware services',
    itemListElement: HARDWARE_SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.text },
    })),
  },
};

export default function HardwarePage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={service} />

      <PageHead
        refTag="U1 / Hardware"
        sheet="Sheet 2 of 5"
        scene={<Scene kind="module" label="3D model of an embedded compute module that separates into its layers as you scroll." />}
        title="Deep-tech hardware, from schematic to tested board."
        aside={
          <div className="cta-row">
            <Link href="/contact" className="btn">
              Start a project <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        }
      >
        <p>
          We design circuits, lay out boards and write the firmware that runs on them. Bring us an idea, a half-finished
          design or a board that misbehaves.
        </p>
      </PageHead>

      <section className="sec sec--rule">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">C1–C8 / Services</span>
            <h2 className="h2">What we design and build</h2>
            <p className="lede muted">
              Circuit, layout, firmware and manufacturing choices affect each other. We work on them together.
            </p>
          </div>
          <div className="grid-4 rv">
            {HARDWARE_SERVICES.map((s) => (
              <div key={s.ref} className="cell">
                <span className="mono">{s.ref}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">01–06 / Process</span>
            <h2 className="h2">How a project moves</h2>
            <p className="lede muted">
              Six stages, each with its own outputs, and each one feeding the next. Scroll through to see what every
              stage produces.
            </p>
          </div>
          <div>
            <Stackup />
          </div>
        </div>
      </section>

      <section className="sec sec--mask">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">D1–D4 / Deliverables</span>
            <h2 className="h2">What you get at the end</h2>
            <p className="lede muted">
              {OWNERSHIP?.text} You can take the files to another fab or another engineer without asking us.
            </p>
          </div>
          <div className="grid-4 rv">
            {DELIVERABLES.map((d) => (
              <div key={d.ref} className="cell">
                <span className="mono">{d.ref}</span>
                <h3 className="h3">{d.title}</h3>
                <p className="muted">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">JP1 / Engagement</span>
            <h2 className="h2">One stage, or the whole product</h2>
            <p className="lede muted">Hand us the part you are missing, or the full job. The deliverables are yours either way.</p>
          </div>
          <div className="split rv">
            <div className="panel">
              <span className="tag">Option A</span>
              <h3 className="h2">A single stage</h3>
              <p className="muted">
                You have a team or a design already and need one piece done well. We work from your files and hand back
                ours in the same open formats.
              </p>
              <ul className="pins">
                {SINGLE_STAGES.map((s) => (
                  <li key={s.ref}>
                    <span>{s.ref}</span>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel panel--mask on-dark">
              <span className="tag">Option B</span>
              <h3 className="h2">A complete product</h3>
              <p className="muted">
                We take it from concept to delivery. Hardware and software sit under one team, with one point of
                accountability when the two have to meet.
              </p>
              <ul className="pins">
                {COMPLETE_PRODUCT.map((p) => (
                  <li key={p.ref}>
                    <span>{p.ref}</span>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us what the board has to do."
        text="A paragraph, a sketch or an existing schematic is enough to start. If you need an NDA first, say so."
      />
    </>
  );
}
