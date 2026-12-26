/**
 * Single source of truth for company facts and page content.
 * Everything here is a statement the company can stand behind: registrations,
 * programme selections and the audited EAK capability matrix. No invented
 * metrics, clients or case studies live in this file.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.tuskinnovations.in').replace(/\/$/, '');

export const COMPANY = {
  legalName: 'TUSK INNOVATIONS GLOBAL PRIVATE LIMITED',
  displayLegal: 'Tusk Innovations Global Pvt. Ltd.',
  name: 'Tusk Innovations',
  cin: 'U62011KL2026PTC106386',
  email: 'tuskinnovationsglobal@gmail.com',
  /** Every enquiry submitted through the website is delivered here. */
  enquiryEmail: 'nijop@tuskinnovations.in',
  phone: '+91 62823 53042',
  phoneHref: 'tel:+916282353042',
  addressLines: ['26/378(1), Thekkumoodu', 'Vanchiyoor P.O., Thiruvananthapuram', 'Kerala 695035, India'],
  city: 'Thiruvananthapuram, Kerala',
  github: 'https://github.com/NijoP',
  eakRepo: 'https://github.com/NijoP/electronics-agent-kit-new-prototype',
  ksumProfile: 'https://startups.startupmission.in/startups/poGrk',
} as const;

export const NAV = [
  { href: '/hardware', label: 'Hardware', ref: 'U1' },
  { href: '/ai-agents', label: 'AI Agents', ref: 'U2' },
  { href: '/electronics-agent-kit', label: 'EAK', ref: 'U3' },
  { href: '/insights', label: 'Insights', ref: 'U4' },
  { href: '/about', label: 'Company', ref: 'U5' },
] as const;

/* ------------------------------------------------------------------ */
/* Recognition: selections first, statutory registrations second.      */
/* ------------------------------------------------------------------ */

export interface Credential {
  id: string;
  kind: 'Selection' | 'Registration';
  title: string;
  body: string;
  detail: string;
  description: string;
  href: string;
}

export const CREDENTIALS: Credential[] = [
  {
    id: 'nvidia-inception',
    kind: 'Selection',
    title: 'NVIDIA Inception Program',
    body: 'NVIDIA Corporation',
    detail: 'Global AI startup programme',
    description:
      'Tusk Innovations is part of the NVIDIA Inception Program, which supports technology startups building AI and advanced technology solutions.',
    href: 'https://www.nvidia.com/en-us/startups/',
  },
  {
    id: 'ksum-idea-grant',
    kind: 'Selection',
    title: 'Kerala Startup Mission Idea Grant',
    body: 'Kerala Startup Mission (KSUM)',
    detail: 'Technology & innovation grant',
    description:
      'Selected under the Kerala Startup Mission Idea Grant programme for technology and innovation development in AI-assisted electronics engineering.',
    href: COMPANY.ksumProfile,
  },
  {
    id: 'dpiit',
    kind: 'Registration',
    title: 'DPIIT-recognised startup',
    body: 'Department for Promotion of Industry and Internal Trade',
    detail: 'Startup India initiative',
    description:
      'Recognised as a startup under the Startup India initiative by the Department for Promotion of Industry and Internal Trade, Government of India.',
    href: 'https://www.startupindia.gov.in/',
  },
  {
    id: 'mca',
    kind: 'Registration',
    title: 'Incorporated under the Companies Act',
    body: 'Ministry of Corporate Affairs, Government of India',
    detail: `CIN ${COMPANY.cin}`,
    description:
      'Tusk Innovations Global Pvt. Ltd. is incorporated and registered with the Ministry of Corporate Affairs, Government of India.',
    href: 'https://www.mca.gov.in/',
  },
  {
    id: 'ksum-registration',
    kind: 'Registration',
    title: 'Registered with Kerala Startup Mission',
    body: 'Government of Kerala',
    detail: 'State startup registry',
    description:
      'Registered as a technology startup with Kerala Startup Mission, the Government of Kerala’s nodal agency for entrepreneurship development.',
    href: COMPANY.ksumProfile,
  },
];

/* ------------------------------------------------------------------ */
/* Hardware practice                                                    */
/* ------------------------------------------------------------------ */

export const HARDWARE_SERVICES = [
  {
    ref: 'C1',
    title: 'Circuit & schematic design',
    text: 'Analog, digital and mixed-signal schematics with electrical rule checks, power budgets and component selection.',
  },
  {
    ref: 'C2',
    title: 'Multi-layer PCB layout',
    text: 'Two to eight-plus layers: stackup design, controlled impedance, differential pairs, length matching and thermal relief.',
  },
  {
    ref: 'C3',
    title: 'Embedded firmware',
    text: 'Bare-metal and RTOS firmware for ARM Cortex-M, STM32, ESP32 and custom MCU platforms, tuned for latency and power.',
  },
  {
    ref: 'C4',
    title: 'IoT & sensor systems',
    text: 'Wireless links, sensor integration, power electronics, regulators and custom controllers.',
  },
  {
    ref: 'C5',
    title: 'Design for manufacturing',
    text: 'DFM/DFA review of trace widths, annular rings, clearances and panelisation before anything is sent to a fab.',
  },
  {
    ref: 'C6',
    title: 'BOM & sourcing',
    text: 'Bills of materials with lifecycle checks and second-source alternatives, plus help with procurement.',
  },
  {
    ref: 'C7',
    title: 'Prototype bring-up',
    text: 'Board bring-up, power-rail and signal verification on the bench, thermal checks and hardware debugging.',
  },
  {
    ref: 'C8',
    title: 'Manufacturing hand-off',
    text: 'Gerber RS-274X, drill, centroid and assembly packages, and coordination with fabrication and assembly houses.',
  },
] as const;

/** The six-stage delivery process, drawn on the site as a six-layer stackup. */
export const STACKUP = [
  {
    layer: 'L1',
    name: 'Discovery',
    material: 'Requirements',
    summary: 'Pin down what the product must do, where it lives and what it may cost.',
    details:
      'We work through functional requirements, operating environment, compliance boundaries and cost targets with your team.',
    outputs: ['Functional requirements specification', 'Feasibility assessment'],
  },
  {
    layer: 'L2',
    name: 'Architecture',
    material: 'System design',
    summary: 'Choose the topology and the parts before a single trace is drawn.',
    details:
      'System block diagram, component feasibility, and the contract between hardware and software are settled here.',
    outputs: ['System block diagram', 'Hardware–software interface contract'],
  },
  {
    layer: 'L3',
    name: 'Design',
    material: 'Schematic · layout · firmware',
    summary: 'Circuits, boards and firmware are developed side by side.',
    details:
      'Schematics and simulation, multi-layer layout and firmware drivers progress in parallel so each informs the other.',
    outputs: ['Circuit schematics', 'PCB layout', 'Firmware & drivers'],
  },
  {
    layer: 'L4',
    name: 'Verification',
    material: 'Test',
    summary: 'Rules are checked by tools; behaviour is checked on the bench.',
    details:
      'ERC and DRC reports, signal-integrity checks, software test suites and stress evaluation of the prototype.',
    outputs: ['ERC / DRC reports', 'Bench test results', 'Power & thermal profile'],
  },
  {
    layer: 'L5',
    name: 'Production',
    material: 'Manufacturing',
    summary: 'A fabrication package any standard fab can build from.',
    details:
      'Gerbers, drill files, BOM and centroid files are generated and reviewed; fabrication and assembly are coordinated.',
    outputs: ['Gerber & drill files', 'BOM with alternates', 'Assembly review'],
  },
  {
    layer: 'L6',
    name: 'Delivery',
    material: 'Hand-over',
    summary: 'Hardware, source and documentation — all of it yours.',
    details:
      'Tested boards, source repositories, schematics and architecture documentation are handed over, with support afterwards.',
    outputs: ['Tested hardware', 'Source repositories', 'Design documentation'],
  },
] as const;

/* ------------------------------------------------------------------ */
/* AI agents practice                                                   */
/* ------------------------------------------------------------------ */

export const AGENTS = [
  { id: 'enquiry', ref: 'A1', name: 'Enquiry agent', job: 'Answers size, stock and delivery questions on WhatsApp, Instagram and the store chat.' },
  { id: 'sales', ref: 'A2', name: 'Sales agent', job: 'Follows up abandoned carts and repeat buyers, and hands warm leads to a person.' },
  { id: 'stock', ref: 'A3', name: 'Stock agent', job: 'Keeps inventory in step across channels and flags what to reorder.' },
  { id: 'dispatch', ref: 'A4', name: 'Dispatch agent', job: 'Books couriers, sends tracking updates and confirms cash-on-delivery orders.' },
  { id: 'returns', ref: 'A5', name: 'Returns agent', job: 'Triages exchange and return requests against your policy.' },
  { id: 'books', ref: 'A6', name: 'Books agent', job: 'Reconciles payments with orders and writes the daily numbers.' },
] as const;

export type AgentId = (typeof AGENTS)[number]['id'];

export interface ScenarioStep {
  agent: AgentId | 'customer' | 'owner';
  text: string;
  /** Requires a human decision before the flow continues. */
  gate?: boolean;
}

export interface Scenario {
  id: string;
  label: string;
  title: string;
  steps: ScenarioStep[];
}

/** Illustrative walk-throughs for an online clothing brand. Not client data. */
export const SCENARIOS: Scenario[] = [
  {
    id: 'size',
    label: 'Size question',
    title: 'A shopper asks about fit at 11:40 pm',
    steps: [
      { agent: 'customer', text: '“Is the linen overshirt true to size? I’m usually a medium.”' },
      { agent: 'enquiry', text: 'Reads the size chart and fit notes for the overshirt, replies with chest and length for M.' },
      { agent: 'stock', text: 'Confirms M is in stock in two colours; L is down to one piece.' },
      { agent: 'enquiry', text: 'Sends both colours with a checkout link and the delivery estimate for the shopper’s pincode.' },
      { agent: 'sales', text: 'Order placed. Notes the customer’s size for next time.' },
    ],
  },
  {
    id: 'cart',
    label: 'Abandoned cart',
    title: 'A cart is left with two items in it',
    steps: [
      { agent: 'sales', text: 'Spots a cart idle for three hours: one kurta set, one dupatta.' },
      { agent: 'stock', text: 'Checks both are still available so the reminder does not promise sold-out stock.' },
      { agent: 'sales', text: 'Drafts a WhatsApp reminder. A discount is outside its limits, so it asks first.' },
      { agent: 'owner', text: 'You approve free shipping instead of a discount — one tap.', gate: true },
      { agent: 'sales', text: 'Sends the reminder with free shipping applied. Cart recovered.' },
    ],
  },
  {
    id: 'order',
    label: 'Order to doorstep',
    title: 'A cash-on-delivery order comes in',
    steps: [
      { agent: 'dispatch', text: 'Messages the buyer to confirm the COD order and the address.' },
      { agent: 'stock', text: 'Reserves the pieces and updates stock on the website and marketplace listing.' },
      { agent: 'dispatch', text: 'Books the courier, generates the label and sends the tracking link.' },
      { agent: 'books', text: 'Logs the order as COD-pending and matches it when the remittance arrives.' },
      { agent: 'dispatch', text: 'Delivered. Asks for a review two days later.' },
    ],
  },
  {
    id: 'return',
    label: 'Return request',
    title: 'A customer wants to exchange a size',
    steps: [
      { agent: 'customer', text: '“The trousers are too long. Can I swap for a 30?”' },
      { agent: 'returns', text: 'Checks the order is inside the exchange window and the item is eligible.' },
      { agent: 'stock', text: 'Size 30 is available. Holds one piece for the exchange.' },
      { agent: 'returns', text: 'The item was bought on sale, which your policy flags for review.' },
      { agent: 'owner', text: 'You approve the exchange. The agent never bends policy on its own.', gate: true },
      { agent: 'dispatch', text: 'Books the reverse pickup and ships the replacement.' },
    ],
  },
];

export const AGENT_PRINCIPLES = [
  {
    title: 'Start with the bottleneck',
    text: 'We map how orders, enquiries and stock actually move through your business, then automate the step that costs the most time. Sometimes that needs an agent; sometimes a plain script is the better answer.',
  },
  {
    title: 'Agents propose, rules decide',
    text: 'Each agent has a narrow job and hard limits. Discounts, refunds and anything irreversible wait for a person. If a check cannot be completed, the agent stops and asks.',
  },
  {
    title: 'Grounded in your data',
    text: 'Answers come from your catalogue, policies and order history — not from a model’s imagination. Every action is logged so you can see who did what, and why.',
  },
  {
    title: 'Built into what you already use',
    text: 'WhatsApp, Instagram, your storefront, courier and payment accounts. No new dashboard to learn unless you want one.',
  },
] as const;

export const AGENT_SERVICES = [
  'Multi-agent workflows for sales and operations',
  'Business process automation',
  'Assistants grounded in your own documents (RAG)',
  'Private LLM integrations with access control',
  'Operational dashboards and reporting',
  'Custom web and desktop applications',
] as const;

/* ------------------------------------------------------------------ */
/* Electronics Agent Kit                                                */
/* ------------------------------------------------------------------ */

export type CapabilityStatus = 'Implemented' | 'Partial' | 'Planned';

export const EAK_CAPABILITIES: { name: string; area: string; status: CapabilityStatus; text: string }[] = [
  {
    name: 'Live terminal-to-EDA sync',
    area: 'Workstation',
    status: 'Implemented',
    text: 'A coding agent edits the design through typed commands; schematic and PCB views update live, keeping camera and selection.',
  },
  {
    name: 'Typed engine, fail-closed validation',
    area: 'Kernel',
    status: 'Implemented',
    text: 'Every change is a typed command on one canonical design model. ERC and DRC are computed by deterministic engines; unknown checks fail closed.',
  },
  {
    name: 'Schematic design & editing',
    area: 'Schematic',
    status: 'Implemented',
    text: 'Drag-and-drop placement, wires, junctions, net labels, no-connect markers, mirror, and multi-level undo and redo.',
  },
  {
    name: 'PCB layout & layer manager',
    area: 'PCB',
    status: 'Implemented',
    text: 'Board outlines, footprints, tracks, vias, zone refills with connectivity recomputation, net highlighting and multi-layer stackups.',
  },
  {
    name: 'ERC & DRC',
    area: 'Verification',
    status: 'Implemented',
    text: 'ERC is required before PCB sync; clearance and connectivity DRC produce explicit findings and disclose what was not checked.',
  },
  {
    name: '3D board view',
    area: 'Rendering',
    status: 'Implemented',
    text: 'Interactive 3D rendering of substrate, copper, drill holes and component bodies for visual inspection.',
  },
  {
    name: 'Vendor-neutral component library',
    area: 'Components',
    status: 'Implemented',
    text: 'EAK’s own structured component format is the source of truth: verified pin matrices, parametric attributes and symbol-to-footprint maps.',
  },
  {
    name: 'KiCad asset interchange',
    area: 'Interop',
    status: 'Implemented',
    text: 'Imports .kicad_sym symbols and .kicad_mod footprints with transactional library commits.',
  },
  {
    name: 'Manufacturing package (draft)',
    area: 'Manufacturing',
    status: 'Implemented',
    text: 'Deterministic RS-274X Gerbers, Excellon drill files, BOM and centroid files — explicitly marked draft, for review.',
  },
  {
    name: 'Auto-placement & auto-routing',
    area: 'PCB',
    status: 'Partial',
    text: 'Native placement heuristics and a built-in router, working in developer preview for quick layout exploration.',
  },
  {
    name: 'Circuit simulation (ngspice)',
    area: 'Verification',
    status: 'Partial',
    text: 'ngspice interface for transient, AC and DC operating-point analysis from schematic models.',
  },
  {
    name: 'Agent orchestration',
    area: 'AI',
    status: 'Partial',
    text: 'Typed task graphs, journaled task history, scoped context and re-runs across agent phases.',
  },
  {
    name: 'Push-and-shove routing',
    area: 'PCB',
    status: 'Planned',
    text: 'Obstacle avoidance and trace pushing during interactive routing for dense boards.',
  },
];

export type GateStatus = 'Completed' | 'Active' | 'Planned';

export const EAK_ROADMAP: { gate: number; title: string; milestone: string; status: GateStatus }[] = [
  { gate: 0, title: 'Repository reset & canonical foundations', milestone: 'Clean repository, verified docs', status: 'Completed' },
  { gate: 1, title: 'Foundation product & Tauri spine', milestone: 'Developer preview', status: 'Completed' },
  { gate: 2, title: 'Model intelligence & boundary isolation', milestone: 'Real AI engineering workflow', status: 'Active' },
  { gate: 3, title: 'Component intelligence & parametric search', milestone: 'Component-aware engineering', status: 'Active' },
  { gate: 4, title: 'Schematic synthesis & netlist generation', milestone: 'Schematic-capable', status: 'Active' },
  { gate: 5, title: 'PCB physical geometry & placement', milestone: 'PCB-capable', status: 'Active' },
  { gate: 6, title: 'Verification & physics engine', milestone: 'Verified engineering workflow', status: 'Active' },
  { gate: 7, title: 'Autonomous multi-agent engineering crew', milestone: 'Autonomous workflow orchestration', status: 'Planned' },
  { gate: 8, title: 'Manufacturing & supply-chain compilation', milestone: 'Public v1', status: 'Planned' },
];

export const EAK_STACK = [
  { layer: 'Core kernel', tech: 'Rust', role: 'Deterministic fold over an event log, typed physical units, architecture boundaries enforced by the crate graph.' },
  { layer: 'Desktop shell', tech: 'Tauri v2', role: 'A light local-first desktop runtime. Your design files stay on your machine.' },
  { layer: 'Editors', tech: 'React & TypeScript', role: 'Schematic canvas, multi-layer PCB editor and terminal.' },
  { layer: 'Verification', tech: 'Rust ERC / DRC engines', role: 'Clearance and connectivity checks computed deterministically, never estimated by a model.' },
] as const;

/* ------------------------------------------------------------------ */
/* Company                                                              */
/* ------------------------------------------------------------------ */

export const TENETS = [
  {
    n: '01',
    title: 'Fail closed',
    text: 'If a check cannot be shown to pass, it fails. That holds for a clearance rule on a board and for a refund an agent wants to issue.',
  },
  {
    n: '02',
    title: 'No lock-in',
    text: 'Deliverables are standard, open formats — Gerber RS-274X, IPC-D-356, KiCad assets, plain source code. The client owns the IP.',
  },
  {
    n: '03',
    title: 'Simplest thing that works',
    text: 'The simplest circuit and the shortest code path are usually the most reliable. We remove abstraction before we add it.',
  },
] as const;

export const FAQS = [
  {
    q: 'What does Tusk Innovations do?',
    a: 'Two things. We design electronics — schematics, multi-layer PCBs and embedded firmware — and take hardware from concept to a manufacturable, tested product. And we build AI automation for businesses: small teams of AI agents that handle sales and operations work.',
  },
  {
    q: 'We are a small online brand. Is AI automation realistic for us?',
    a: 'Yes — that is who it is designed for. We start with one bottleneck, such as answering enquiries or following up abandoned carts, connect an agent to the tools you already use, and expand only once it is earning its keep.',
  },
  {
    q: 'Will an AI agent make decisions without asking us?',
    a: 'Only the ones you allow. Each agent works inside limits you set. Discounts, refunds and anything that cannot be undone are routed to a person for approval, and every action is logged.',
  },
  {
    q: 'Do you offer PCB design on its own?',
    a: 'Yes. You can engage us for a schematic, a layout, firmware, a DFM review or a complete product. Layouts range from two to eight-plus layers, with impedance control where the design needs it.',
  },
  {
    q: 'Who owns the design files and code?',
    a: 'You do. We deliver in open, standard formats and hand over source repositories, schematics and documentation at the end of the project.',
  },
  {
    q: 'What is Electronics Agent Kit?',
    a: 'EAK is our open-source prototype of an AI-native electronics workstation. AI agents propose design changes; deterministic engines verify them. It is a working prototype, and we publish exactly which parts are implemented, partial or planned.',
  },
  {
    q: 'How do we start?',
    a: 'Send a short brief through the enquiry form or by email. We will set up a discovery call, sign an NDA if you need one, and come back with a scoped proposal.',
  },
] as const;

/* ------------------------------------------------------------------ */
/* Insights                                                             */
/* ------------------------------------------------------------------ */

export interface Article {
  slug: string;
  title: string;
  date: string;
  minutes: number;
  topic: string;
  excerpt: string;
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'why-hardware-engineering-needs-canonical-state',
    title: 'Why hardware engineering demands canonical state, not loose CAD files',
    date: '2026-10-15',
    minutes: 6,
    topic: 'Architecture',
    excerpt:
      'Traditional EDA tools store truth across disparate file formats. Treating the engineering model as an immutable event stream prevents a whole class of desynchronisation bugs.',
    body: [
      'In conventional electronics workflows, engineering truth is scattered across unstructured datasheets, isolated schematic files (.kicad_sch), PCB layouts (.kicad_pcb), and separate spreadsheet BOMs.',
      'When an engineer updates an op-amp feedback resistor in the schematic, the PCB routing or heat dissipation calculations may fall out of sync silently. When AI is introduced into this paradigm without a single source of truth, hallucinations produce disastrous physical outcomes.',
      'At Tusk, we designed Electronics Agent Kit around a non-negotiable rule: external file formats are never the source of truth. The EAK runtime maintains a canonical event log. Every component choice, net connection, and pin mapping is committed only through validated deterministic verification checks.',
    ],
  },
  {
    slug: 'clean-architecture-in-rust-eda',
    title: 'Enforcing clean architecture at compile time in Rust',
    date: '2026-09-28',
    minutes: 8,
    topic: 'Engineering',
    excerpt:
      'How we structured EAK into concentric rings where dependencies point only inward, so UI frameworks, CAD wrappers and LLMs remain peripheral adapters.',
    body: [
      'EDA software tends to grow into monolithic systems with tight coupling between geometric rendering engines, schematic databases, and file parsers.',
      'In EAK, we enforce Robert C. Martin’s Clean Architecture using Cargo workspace crate boundaries. The central kernel (eak-runtime) depends only on domain definitions (eak-domain), physical units (eak-units), and abstract ports (eak-ports).',
      'This means our KiCad integration (eak-kicad), desktop UI (Tauri), and LLM reasoning providers (eak-reasoning) are merely peripheral adapters. They can be refactored, replaced, or mocked in tests without altering a single line of core engineering logic.',
    ],
  },
  {
    slug: 'from-intent-to-verified-board',
    title: 'From intent in to manufactured board out: the engineering pipeline',
    date: '2026-09-10',
    minutes: 5,
    topic: 'Research',
    excerpt:
      'An inside look at the pipeline that guides raw product requirements toward verified manufacturing packages without sacrificing engineering rigour.',
    body: [
      'Building an electronic device requires passing through distinct engineering phases: requirement interpretation, component selection, datasheet electrical constraint extraction, schematic creation, physics validation, and PCB routing.',
      'We do not treat AI as a conversational gimmick that spits out complete circuit boards blindly. Instead, AI proposes incremental modifications across a validated capability seam.',
      'Each proposal must pass deterministic physics and connectivity checks before it can alter the canonical engineering model. The result is verifiable engineering progression.',
    ],
  },
];

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
