import Image from 'next/image';
import Link from 'next/link';
import { AgentFloor } from '@/components/AgentFloor';
import { CtaBand, Faq, JsonLd, Stackup } from '@/components/Blocks';
import { HeroBoard } from '@/components/HeroBoard';
import { EAK_CAPABILITIES, FAQS, TENETS } from '@/lib/site';

const count = (s: string) => EAK_CAPABILITIES.filter((c) => c.status === s).length;

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-meta">
            <span className="tag">Tusk Innovations Global Pvt. Ltd.</span>
            <span className="tag tag--bare">Thiruvananthapuram, India · Sheet 1 of 6</span>
          </div>

          <h1 className="display">
            <span>Boards that boot.</span>
            <span>
              Agents that <em>close.</em>
            </span>
          </h1>

          <div className="hero-row">
            <p className="lede lede--wide">
              We design electronics and embedded systems, and we deploy teams of AI agents that run sales and operations for
              growing businesses. Both are engineered the same way: every step checked, nothing guessed.
            </p>
            <div className="cta-row">
              <Link href="/contact" className="btn">
                Start a project <span className="arr" aria-hidden="true">→</span>
              </Link>
              <Link href="#practices" className="btn btn--ghost">
                See what we do
              </Link>
            </div>
          </div>

          <figure>
            <div className="board">
              <HeroBoard />
            </div>
            <figcaption className="board-cap mono">
              <span>Fig. 1 — One board, two practices: hardware on the left, an agent team on the right.</span>
              <span>Not to scale</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Recognition ---------- */}
      <section className="sec sec--tight" aria-labelledby="recognition-h">
        <div className="wrap">
          <h2 id="recognition-h" className="tag" style={{ marginBottom: '1.25rem' }}>
            Selected by · registered with
          </h2>
          <ul className="creds">
            <li>
              <span className="mono muted">Selection</span>
              <b>NVIDIA Inception Program</b>
              <span>Part of NVIDIA’s programme for AI startups.</span>
            </li>
            <li>
              <span className="mono muted">Selection</span>
              <b>Kerala Startup Mission Idea Grant</b>
              <span>For AI-assisted electronics engineering.</span>
            </li>
            <li>
              <span className="mono muted">Registration</span>
              <b>DPIIT-recognised startup</b>
              <span>Startup India, Government of India.</span>
            </li>
            <li>
              <span className="mono muted">Registration</span>
              <b>Incorporated with the MCA</b>
              <span>Private limited company, registered in Kerala.</span>
            </li>
          </ul>
          <p style={{ marginTop: '1.5rem' }}>
            <Link href="/about#recognition" className="link">
              Details and registry links <span className="arr" aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Two practices ---------- */}
      <section className="sec sec--rule" id="practices">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">TP1 / What we do</span>
            <h2 className="h2">Two practices. One way of working.</h2>
            <p className="muted">
              A circuit either passes its rule checks or it doesn’t. We hold software agents to the same standard: narrow
              jobs, hard limits, and a person in the loop where it matters.
            </p>
          </div>

          <div className="split">
            <article className="panel rv">
              <div className="panel-top">
                <span className="tag">U1 / Hardware</span>
                <span className="panel-no" aria-hidden="true">
                  01
                </span>
              </div>
              <h3 className="h2">Hardware design &amp; embedded engineering</h3>
              <p className="muted">
                Deep-tech electronics from schematic to tested board: circuit design, multi-layer PCB layout, firmware and
                the manufacturing package that goes to the fab.
              </p>
              <ul className="pins">
                <li>
                  <span>01</span>
                  <span>Schematics &amp; multi-layer PCB layout</span>
                </li>
                <li>
                  <span>02</span>
                  <span>Firmware for ARM Cortex-M, STM32, ESP32</span>
                </li>
                <li>
                  <span>03</span>
                  <span>IoT, sensors &amp; power electronics</span>
                </li>
                <li>
                  <span>04</span>
                  <span>DFM, BOM, bring-up &amp; manufacturing hand-off</span>
                </li>
              </ul>
              <Link href="/hardware" className="link">
                Hardware engineering <span className="arr" aria-hidden="true">→</span>
              </Link>
            </article>

            <article className="panel panel--mask on-dark rv">
              <div className="panel-top">
                <span className="tag">U2 / AI agents</span>
                <span className="panel-no" aria-hidden="true">
                  02
                </span>
              </div>
              <h3 className="h2">AI agents for sales &amp; operations</h3>
              <p className="muted">
                Automation for businesses that are growing faster than their team. For an online clothing brand, that is a
                handful of agents answering enquiries, recovering carts, syncing stock and booking couriers.
              </p>
              <ul className="pins">
                <li>
                  <span>01</span>
                  <span>Enquiries on WhatsApp, Instagram &amp; store chat</span>
                </li>
                <li>
                  <span>02</span>
                  <span>Cart recovery &amp; repeat-buyer follow-up</span>
                </li>
                <li>
                  <span>03</span>
                  <span>Stock sync, dispatch &amp; returns</span>
                </li>
                <li>
                  <span>04</span>
                  <span>Daily numbers, with every action logged</span>
                </li>
              </ul>
              <Link href="/ai-agents" className="link">
                AI automation <span className="arr" aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- Agent floor ---------- */}
      <section className="sec sec--mask">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">TP2 / Agents at work</span>
            <h2 className="h2">A shift at an online clothing brand.</h2>
            <p className="muted">
              Pick a situation and watch the team handle it. When a step needs a decision only the owner should make, the
              agents stop and wait — try it.
            </p>
          </div>
          <AgentFloor />
        </div>
      </section>

      {/* ---------- Stackup ---------- */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">TP3 / How hardware moves</span>
            <h2 className="h2">Six layers, concept to delivery.</h2>
            <p className="muted">
              Our process, drawn the way we would draw a board stackup. Come in at any layer — with an idea, a half-finished
              design or a full specification.
            </p>
          </div>
          <div className="rv">
            <Stackup />
          </div>
        </div>
      </section>

      {/* ---------- EAK ---------- */}
      <section className="sec sec--paper">
        <div className="wrap feature">
          <div className="feature-copy">
            <span className="tag">U3 / Our own tool</span>
            <h2 className="h2">Electronics Agent Kit</h2>
            <p className="muted">
              An open-source prototype of an AI-native electronics workstation. Agents propose changes to a design;
              deterministic engines check them. We publish exactly what works today and what doesn’t yet.
            </p>
            <dl className="meter">
              <div>
                <dt>Implemented</dt>
                <dd>{count('Implemented')}</dd>
              </div>
              <div>
                <dt>Partial</dt>
                <dd>{count('Partial')}</dd>
              </div>
              <div>
                <dt>Planned</dt>
                <dd>{count('Planned')}</dd>
              </div>
            </dl>
            <Link href="/electronics-agent-kit" className="link">
              Capability matrix &amp; roadmap <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
          <figure className="shot rv">
            <div className="shot-bar mono">
              <i aria-hidden="true" />
              EAK prototype — 4-layer demo board
            </div>
            <Image
              src="/assets/eak/pcb/eak-pcb-4layers.png"
              alt="Screenshot of the Electronics Agent Kit prototype showing a schematic editor beside a four-layer PCB view, with a command log underneath."
              width={1400}
              height={900}
              sizes="(min-width: 62rem) 56vw, 100vw"
            />
          </figure>
        </div>
      </section>

      {/* ---------- Tenets ---------- */}
      <section className="sec sec--mask">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">TP4 / Principles</span>
            <h2 className="h2">Checked, not guessed.</h2>
            <p className="muted">Three rules that apply whether the deliverable is a board or a bot.</p>
          </div>
          <ol className="tenets">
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

      {/* ---------- FAQ ---------- */}
      <section className="sec">
        <div className="wrap two-col">
          <div className="stack-gap">
            <span className="tag">TP5 / Questions</span>
            <h2 className="h2">Asked often.</h2>
          </div>
          <Faq />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
