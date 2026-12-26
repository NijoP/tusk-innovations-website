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
  { href: '/about', label: 'Company', ref: 'U4' },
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
  { id: 'enquiry', ref: 'A1', name: 'Enquiry agent', job: 'Answers questions on price, availability and timing across chat, email and messaging.' },
  { id: 'sales', ref: 'A2', name: 'Sales agent', job: 'Qualifies leads, prepares quotes and follows up until there is a yes or a no.' },
  { id: 'inventory', ref: 'A3', name: 'Inventory agent', job: 'Keeps stock, parts and capacity in step across your systems, and flags shortfalls.' },
  { id: 'fulfilment', ref: 'A4', name: 'Fulfilment agent', job: 'Schedules deliveries, jobs and bookings, and keeps the customer informed.' },
  { id: 'support', ref: 'A5', name: 'Support agent', job: 'Triages service requests, returns and complaints against your policy.' },
  { id: 'finance', ref: 'A6', name: 'Finance agent', job: 'Matches payments to orders, chases invoices and writes the daily numbers.' },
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
  /** The kind of business used for this example. */
  sector: string;
  title: string;
  steps: ScenarioStep[];
}

/** Illustrative walk-throughs, one per kind of business. Not client data. */
export const SCENARIOS: Scenario[] = [
  {
    id: 'enquiry',
    label: 'New enquiry',
    sector: 'Furniture retailer',
    title: 'A customer asks about a sofa at 11:40 pm',
    steps: [
      { agent: 'customer', text: '“Do you have the three-seater in grey, and how soon can it be delivered?”' },
      { agent: 'enquiry', text: 'Finds the model in the catalogue and replies with the dimensions, fabric options and price.' },
      { agent: 'inventory', text: 'Confirms grey is in the warehouse; the green fabric is made to order.' },
      { agent: 'fulfilment', text: 'Checks the delivery calendar for the customer’s area and offers two slots this week.' },
      { agent: 'sales', text: 'Sends an order link with the chosen slot held for 24 hours, and records the lead.' },
    ],
  },
  {
    id: 'quote',
    label: 'Quote follow-up',
    sector: 'Automotive workshop',
    title: 'A repair quote has gone unanswered for three days',
    steps: [
      { agent: 'sales', text: 'Spots an open quote for a brake and suspension job with no reply.' },
      { agent: 'inventory', text: 'Checks the parts are still in stock, so the follow-up does not promise what cannot be done.' },
      { agent: 'sales', text: 'Drafts a follow-up. The customer asked about price, and a discount is outside its limits, so it asks first.' },
      { agent: 'owner', text: 'You approve a free pick-up and drop instead of a discount — one tap.', gate: true },
      { agent: 'sales', text: 'Sends the offer. The customer accepts.' },
      { agent: 'fulfilment', text: 'Books the workshop bay and sends the customer a reminder for the day.' },
    ],
  },
  {
    id: 'order',
    label: 'Order to delivery',
    sector: 'Online store',
    title: 'An order comes in on a Sunday',
    steps: [
      { agent: 'sales', text: 'Confirms the order and the delivery address with the buyer.' },
      { agent: 'inventory', text: 'Reserves the items and updates availability everywhere the product is listed.' },
      { agent: 'fulfilment', text: 'Books the carrier, prints the label and sends the tracking link.' },
      { agent: 'finance', text: 'Records the payment as pending and matches it when the money arrives.' },
      { agent: 'support', text: 'Delivered. Checks in two days later and asks for a review.' },
    ],
  },
  {
    id: 'service',
    label: 'Service request',
    sector: 'Appliance service company',
    title: 'A customer reports a fault',
    steps: [
      { agent: 'customer', text: '“The unit you installed last year has stopped cooling.”' },
      { agent: 'support', text: 'Finds the installation record and asks two questions to narrow down the fault.' },
      { agent: 'inventory', text: 'The likely part is in stock at the nearest depot.' },
      { agent: 'support', text: 'The warranty ended three weeks ago. Your policy sends borderline cases to a person.' },
      { agent: 'owner', text: 'You approve a free repair as goodwill. The agent never bends policy on its own.', gate: true },
      { agent: 'fulfilment', text: 'Books a technician for tomorrow morning and confirms the visit with the customer.' },
      { agent: 'finance', text: 'Logs the goodwill repair so the cost shows in this month’s numbers.' },
    ],
  },
];

export const AGENT_PRINCIPLES = [
  {
    title: 'Start with the bottleneck',
    text: 'We map how enquiries, orders and jobs actually move through your business, then automate the step that costs the most time. Sometimes that needs an agent; sometimes a plain script is the better answer.',
  },
  {
    title: 'Agents propose, rules decide',
    text: 'Each agent has a narrow job and hard limits. Discounts, refunds and anything irreversible wait for a person. If a check cannot be completed, the agent stops and asks.',
  },
  {
    title: 'Grounded in your data',
    text: 'Answers come from your own catalogue, price lists, policies and records — not from a model’s imagination. Every action is logged so you can see who did what, and why.',
  },
  {
    title: 'Built into what you already use',
    text: 'Your messaging channels, website, CRM, stock and accounting systems. No new dashboard to learn unless you want one.',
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
    a: 'Tusk is a deep-tech company with two practices. We engineer hardware — schematics, multi-layer PCBs and embedded firmware — from concept to a manufacturable, tested product. And we build autonomous multi-agent AI systems that run sales and operations work for businesses in any sector.',
  },
  {
    q: 'We are a small business. Is AI automation realistic for us?',
    a: 'Yes. Retail, furniture, automotive, logistics, services — the pattern is the same. We start with one bottleneck, such as answering enquiries or following up quotes, connect an agent to the tools you already use, and expand only once it is earning its keep.',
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
