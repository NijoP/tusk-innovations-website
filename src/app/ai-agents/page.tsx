import type { Metadata } from 'next';
import Link from 'next/link';
import { AgentFloor } from '@/components/AgentFloor';
import { Scene } from '@/components/Scene';
import { CtaBand, Faq, JsonLd, PageHead } from '@/components/Blocks';
import { AGENTS, AGENT_PRINCIPLES, AGENT_SERVICES, COMPANY, SITE_URL } from '@/lib/site';

const DESCRIPTION =
  'AI automation for small and growing businesses. Teams of AI agents that handle enquiries, sales follow-up, stock, dispatch and returns, with approval limits you set.';

export const metadata: Metadata = {
  title: 'AI agents for small businesses',
  description: DESCRIPTION,
  alternates: { canonical: '/ai-agents' },
};

const STEPS = [
  {
    ref: 'T1',
    title: 'Map the workflow',
    text: 'We follow an order, an enquiry and a return through your business and note where the time goes.',
  },
  {
    ref: 'T2',
    title: 'Pilot one agent',
    text: 'One agent takes on one bottleneck, connected to the tools you already use. You see how it behaves on real work.',
  },
  {
    ref: 'T3',
    title: 'Set the limits',
    text: 'We agree what the agent may do alone, what needs your approval and when it must stop and ask.',
  },
  {
    ref: 'T4',
    title: 'Expand and hand over',
    text: 'More agents join when the first has proved useful. You get the logs, the documentation and the source.',
  },
] as const;

const AI_FAQS = [
  {
    q: 'Do we have to change the tools we use?',
    a: 'Usually not. We connect agents to the website, messaging, CRM, stock and accounting systems you already have, where those services allow it. If one of them cannot be connected, we tell you before we build around it.',
  },
  {
    q: 'What happens when an agent gets something wrong?',
    a: 'AI models can make mistakes, so we design for that. Agents work from your own data, inside narrow limits, and anything irreversible waits for a person. Every action is logged, so you can trace an error and tighten the rule behind it.',
  },
  {
    q: 'Can a customer still reach a person?',
    a: 'Yes. Handing over is part of the design. You decide which conversations go to a person, and the agent passes on the history so the customer does not have to start again.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'A description of how work moves today and the step that takes up the most time. After that, we need your policies, your catalogue and access to the accounts the first agent will use.',
  },
] as const;

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'AI Agents', item: `${SITE_URL}/ai-agents` },
  ],
};

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI agent automation for small businesses',
  serviceType: 'Business process automation',
  description: DESCRIPTION,
  url: `${SITE_URL}/ai-agents`,
  provider: { '@type': 'Organization', name: COMPANY.name, legalName: COMPANY.legalName, url: SITE_URL },
  audience: { '@type': 'BusinessAudience', audienceType: 'Small and growing businesses' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'AI and automation services',
    itemListElement: AGENT_SERVICES.map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

export default function AiAgentsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={service} />

      <PageHead
        refTag="U2 / AI agents"
        sheet="Sheet 3 of 5"
        scene={<Scene kind="agents" label="3D model of six agent nodes linked to one central core." />}
        title="A team of AI agents for your growing business."
        aside={
          <div className="cta-row">
            <Link href="/contact" className="btn">
              Start a project <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        }
      >
        <p>
          We build autonomous multi-agent systems that take on routine sales and operations work — for retail, furniture,
          automotive, logistics, services, or whatever you run. One agent answers enquiries, another follows up quotes,
          another schedules the work. You approve what matters.
        </p>
      </PageHead>

      <section className="sec sec--rule">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">A1–A6 / The team</span>
            <h2 className="h2">One narrow job each</h2>
            <p className="lede muted">
              A typical team. The roles are the same in most businesses; yours may need two of these, or a different set.
            </p>
          </div>
          <div className="grid-3 rv">
            {AGENTS.map((a) => (
              <div key={a.id} className="cell">
                <span className="mono">{a.ref}</span>
                <h3 className="h3">{a.name}</h3>
                <p className="muted">{a.job}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--mask">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">TP1 / Agent floor</span>
            <h2 className="h2">Watch a team work a shift</h2>
            <p className="lede muted">
              Four illustrative examples from four kinds of business, not client data. When a step needs a person, the team pauses
              until you approve it.
            </p>
          </div>
          <AgentFloor />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">R1–R4 / Principles</span>
            <h2 className="h2">How we build them</h2>
            <p className="lede muted">An agent is only useful if you can trust what it does while you are not looking.</p>
          </div>
          <div className="grid-2 rv">
            {AGENT_PRINCIPLES.map((p, i) => (
              <div key={p.title} className="cell">
                <span className="mono">{`R${i + 1}`}</span>
                <h3 className="h3">{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="tag">T1–T4 / Deployment</span>
            <h2 className="h2">How a deployment goes</h2>
            <p className="lede muted">Start small, see it work, then decide whether to add more.</p>
          </div>
          <ol className="grid-4 rv">
            {STEPS.map((s) => (
              <li key={s.ref} className="cell">
                <span className="mono">{s.ref}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap two-col">
          <div className="stack-gap rv">
            <span className="tag">B1–B6 / Services</span>
            <h2 className="h2">Also built here</h2>
            <p className="muted">
              Not every problem needs a team of agents. We also build the software around them, or instead of them.
            </p>
          </div>
          <ul className="pins rv">
            {AGENT_SERVICES.map((s, i) => (
              <li key={s}>
                <span>{`B${i + 1}`}</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--rule">
        <div className="wrap two-col">
          <div className="stack-gap rv">
            <span className="tag">Q1 / Questions</span>
            <h2 className="h2">Before you hand over the inbox</h2>
          </div>
          <div className="rv">
            <Faq items={AI_FAQS} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Which job eats your day?"
        text="Tell us the task you repeat most. We’ll tell you whether it needs an agent, a script or neither."
      />
    </>
  );
}
