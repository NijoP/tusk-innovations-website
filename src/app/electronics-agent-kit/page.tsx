import type { Metadata } from 'next';
import Image from 'next/image';
import { CtaBand, JsonLd, PageHead } from '@/components/Blocks';
import { COMPANY, EAK_CAPABILITIES, EAK_ROADMAP, EAK_STACK, SITE_URL, type CapabilityStatus } from '@/lib/site';

const PAGE_URL = `${SITE_URL}/electronics-agent-kit`;

const DESCRIPTION =
  'Electronics Agent Kit (EAK) is an open-source prototype of an AI-native electronics workstation. AI agents propose design changes; deterministic engines verify them.';

export const metadata: Metadata = {
  title: 'Electronics Agent Kit (EAK)',
  description: DESCRIPTION,
  alternates: { canonical: '/electronics-agent-kit' },
};

const IDEAS = [
  {
    ref: 'E1',
    title: 'One design model',
    text: 'Agents and editors issue typed commands against a single source of truth. The schematic and the board are views of the same design, not separate files to keep in step.',
  },
  {
    ref: 'E2',
    title: 'Proposed by models, verified by engines',
    text: 'A model can suggest a change. It cannot decide that the change is correct. Deterministic engines run the checks, and a check that is not recognised counts as a failure.',
  },
  {
    ref: 'E3',
    title: 'Standard outputs',
    text: 'RS-274X Gerbers, drill files, centroid data and a BOM. The package is marked as a draft, for an engineer to review before anything is made.',
  },
] as const;

const STATUSES: CapabilityStatus[] = ['Implemented', 'Partial', 'Planned'];

const STATUS_COUNTS = STATUSES.map((status) => ({
  status,
  count: EAK_CAPABILITIES.filter((c) => c.status === status).length,
}));

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Electronics Agent Kit', item: PAGE_URL },
  ],
};

const software = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Electronics Agent Kit',
  alternateName: 'EAK',
  description: DESCRIPTION,
  applicationCategory: 'EngineeringApplication',
  operatingSystem: 'Windows, macOS, Linux',
  url: PAGE_URL,
  codeRepository: COMPANY.eakRepo,
  publisher: { '@type': 'Organization', name: COMPANY.name, legalName: COMPANY.legalName, url: SITE_URL },
};

function Shot({ src, alt, caption, sizes }: { src: string; alt: string; caption: string; sizes: string }) {
  return (
    <figure className="shot">
      <figcaption className="shot-bar">
        <i aria-hidden="true" style={{ flex: 'none' }} />
        <span className="mono">{caption}</span>
      </figcaption>
      <Image src={src} alt={alt} width={1400} height={900} sizes={sizes} />
    </figure>
  );
}

export default function ElectronicsAgentKitPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={software} />

      <PageHead
        refTag="U3 / Electronics Agent Kit"
        sheet="Sheet 4 of 6"
        title="Intent in. Manufactured board out."
        aside={
          <div className="cta-row">
            <a href={COMPANY.eakRepo} className="btn" target="_blank" rel="noopener noreferrer">
              View on GitHub <span className="arr" aria-hidden="true">↗</span>
            </a>
            <a href="#status" className="btn btn--ghost">
              See what works today
            </a>
          </div>
        }
      >
        <p>
          That is the goal. Electronics Agent Kit (EAK) is our open-source prototype of an AI-native electronics
          workstation. AI agents propose design changes. Deterministic engines verify them.
        </p>
      </PageHead>

      <section className="sec sec--rule">
        <div className="wrap">
          <div className="note" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            <h2 className="h3">EAK is a working prototype</h2>
            <p>
              Schematic editing, live agent sync and ERC/DRC are functional. Automated routing and simulation are in
              active development. It is not a finished product, and its output needs an engineer’s review.
            </p>
          </div>

          <div className="sec-head rv">
            <span className="tag">DS1 / Screenshots</span>
            <h2 className="h2">The prototype, as it is</h2>
            <p className="lede muted">
              These are real screenshots of a deliberately simple demo: two resistors, wired together. No AI model was
              connected when they were taken.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="rv">
              <Shot
                src="/assets/eak/workspace/eak-main-workspace.png"
                alt="EAK workspace with a project list on the left, a two-resistor schematic beside a close-up of the matching PCB footprints, and an assistant panel on the right."
                caption="EAK prototype — schematic and PCB views of a two-resistor demo board"
                sizes="(min-width: 90rem) 82rem, 94vw"
              />
            </div>
            <div className="split rv">
              <Shot
                src="/assets/eak/schematic/eak-schematic-editor.png"
                alt="EAK schematic editor showing resistors R1 and R2, both 10k, joined by two wires. The PCB view beside it is still empty."
                caption="EAK prototype — schematic editor, before PCB sync"
                sizes="(min-width: 90rem) 41rem, (min-width: 60rem) 47vw, 94vw"
              />
              <Shot
                src="/assets/eak/pcb/eak-pcb-4layers.png"
                alt="EAK PCB view set to four copper layers, showing a rectangular board outline with two small resistor footprints placed near its centre and no routed tracks."
                caption="EAK prototype — four-layer setting, demo board not yet routed"
                sizes="(min-width: 90rem) 41rem, (min-width: 60rem) 47vw, 94vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">E1–E3 / Principles</span>
            <h2 className="h2">Three ideas behind it</h2>
            <p className="lede muted">
              A language model can be useful and still be wrong. EAK is built so that a wrong suggestion has to get past
              the checks.
            </p>
          </div>
          <div className="grid-3 rv">
            {IDEAS.map((idea) => (
              <div key={idea.ref} className="cell">
                <span className="mono">{idea.ref}</span>
                <h3 className="h3">{idea.title}</h3>
                <p className="muted">{idea.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="status">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">TP1 / Status</span>
            <h2 className="h2">What works, and what does not yet</h2>
            <p className="lede muted">
              Every capability has one of three labels. Partial means it runs, but is not complete. Planned means it has
              not been built.
            </p>
          </div>

          <dl className="meter rv" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
            {STATUS_COUNTS.map((s) => (
              <div key={s.status}>
                <dt>{s.status}</dt>
                <dd>{s.count}</dd>
              </div>
            ))}
          </dl>

          <ul className="matrix">
            {EAK_CAPABILITIES.map((c) => (
              <li key={c.name}>
                <span className="area">{c.area}</span>
                <div className="hd">
                  <b>{c.name}</b>
                  {/* On desktop .hd is display:contents; order moves the status into the last column. */}
                  <span className="st" data-s={c.status} style={{ order: 1 }}>
                    {c.status}
                  </span>
                </div>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--mask">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">U3A / Architecture</span>
            <h2 className="h2">Same events in, same board out</h2>
            <p className="lede muted">
              The design is stored as a log of events and rebuilt by replaying them. The same initial state and the same
              event sequence always give the same board state.
            </p>
          </div>
          <div className="grid-4 rv">
            {EAK_STACK.map((s) => (
              <div key={s.layer} className="cell">
                <span className="mono">{s.layer}</span>
                <h3 className="h3">{s.tech}</h3>
                <p className="muted">{s.role}</p>
              </div>
            ))}
          </div>
          <div className="prose rv" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <h3 className="h3">Dependencies point inward</h3>
            <p className="muted">
              The code is arranged in rings, and the compiler enforces them. The kernel depends only on the domain, units
              and ports crates. KiCad, the Tauri interface and LLM providers are adapters at the edge, so each can be
              replaced without changing the core.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">G0–G8 / Roadmap</span>
            <h2 className="h2">The route to a public v1</h2>
            <p className="lede muted">
              Work is split into gates, each with a milestone. Several are active at once, and planned gates have not been
              started.
            </p>
          </div>
          <ol className="gates">
            {EAK_ROADMAP.map((g) => (
              <li key={g.gate} data-s={g.status}>
                <span className="g">
                  <span className="sr-only">Gate </span>
                  {g.gate}
                </span>
                <b>{g.title}</b>
                <div className="row">
                  <span>{g.milestone}</span>
                  <span className="st" data-s={g.status}>
                    {g.status}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">J3 / Open source</span>
            <h2 className="h2">Read it, run it, report what breaks</h2>
            <p className="lede muted">
              The code is public. See the repository for licence and contribution details.
            </p>
          </div>
          <div className="grid-2 rv">
            <div className="cell">
              <span className="mono">Clone</span>
              <h3 className="h3">Get the source</h3>
              <p>
                <code className="mono" style={{ overflowWrap: 'anywhere' }}>
                  git clone {COMPANY.eakRepo}.git
                </code>
              </p>
              <p>
                <a className="link" href={COMPANY.eakRepo} target="_blank" rel="noopener noreferrer">
                  Open the repository <span className="arr" aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
            <div className="cell">
              <span className="mono">Contribute</span>
              <h3 className="h3">Raise an issue</h3>
              <p className="muted">
                Bug reports and questions from people who design boards are useful. Include the steps to reproduce the
                problem if you can.
              </p>
              <p>
                <a className="link" href={`${COMPANY.eakRepo}/issues`} target="_blank" rel="noopener noreferrer">
                  Go to issues <span className="arr" aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Building hardware with AI in the loop?"
        text="Tell us what you are working on and where the checks need to sit. A paragraph is enough to start."
      />
    </>
  );
}
