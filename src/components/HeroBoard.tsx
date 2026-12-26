import type { CSSProperties } from 'react';

/**
 * The hero illustration: one circuit board that carries both halves of the
 * company. Left of the controller sits the hardware (power, connector, sensor,
 * crystal); right of it, six agents drawn as ICs on the same bus.
 *
 * Hand-routed on a 1200 × 520 grid with 45° bends. Decorative, so hidden from
 * assistive tech; the caption beneath it carries the meaning.
 */

const GOLD = 'var(--gold)';
const BODY = '#07130e';

const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;

/** Controller pin positions: ten per side on a 13-unit pitch. */
const PIN = Array.from({ length: 10 }, (_, i) => 202 + i * 13);

const AGENT_CHIPS = [
  { ref: 'A1', name: 'ENQUIRY', x: 830, y: 110 },
  { ref: 'A2', name: 'SALES', x: 1010, y: 110 },
  { ref: 'A3', name: 'STOCK', x: 830, y: 254 },
  { ref: 'A4', name: 'DISPATCH', x: 1010, y: 254 },
  { ref: 'A5', name: 'RETURNS', x: 830, y: 410 },
  { ref: 'A6', name: 'BOOKS', x: 1010, y: 410 },
];

const AGENT_TRACES = [
  'M690 215H731L791 155V131L812 110H820',
  'M690 202H717L771 148V96L807 60H964L990 86V100L1000 110',
  'M690 254H820',
  'M690 280H756L786 310H950L976 284V268L990 254H1000',
  'M690 306H724L790 372V390L810 410H820',
  'M690 319H706L760 373V440L786 466H964L990 440V420L1000 410',
];

const BUS = [0, 1, 2, 3].map((i) => `M100 ${271 + 13 * i}H${300 + 5 * i}L${330 + 5 * i} ${241 + 13 * i}H510`);

const HW_TRACES = [
  ...BUS,
  'M510 306H412L335 383V390',
  'M510 319H425L372 372V401L358 415',
  'M581 350V372L572 381V400',
  'M594 350V366L628 400',
];

function Cap({ x, y, label, v }: { x: number; y: number; label: string; v?: boolean }) {
  const w = v ? 12 : 26;
  const h = v ? 26 : 12;
  return (
    <g>
      <rect x={x} y={y} width={v ? 12 : 8} height={v ? 8 : 12} fill={GOLD} />
      <rect x={v ? x : x + 18} y={v ? y + 18 : y} width={v ? 12 : 8} height={v ? 8 : 12} fill={GOLD} />
      <rect x={v ? x + 1 : x + 8} y={v ? y + 8 : y + 1} width={v ? 10 : 10} height={v ? 10 : 10} fill="#b89a6a" />
      <text x={x + w + 5} y={y + h / 2 + 3} fontSize="8.5" opacity="0.7">
        {label}
      </text>
    </g>
  );
}

export function HeroBoard() {
  return (
    <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="pour" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="#17402f" strokeWidth="5" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#1b5a40" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0d2a1f" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="520" fill="var(--mask)" />
      <rect width="1200" height="520" fill="url(#pour)" opacity="0.5" />
      <rect width="1200" height="520" fill="url(#glow)" />

      {/* board edge & mounting holes */}
      <rect x="14" y="14" width="1172" height="492" rx="18" fill="none" stroke="var(--ivory)" strokeOpacity="0.16" />
      {[
        [44, 44],
        [1156, 44],
        [44, 476],
        [1156, 476],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="13" fill={GOLD} />
          <circle cx={cx} cy={cy} r="6.5" fill="var(--ivory)" />
        </g>
      ))}

      {/* silkscreen zones */}
      <g fontSize="10.5" letterSpacing="2.2" opacity="0.62">
        <text x="76" y="52">HARDWARE</text>
        <text x="1124" y="52" textAnchor="end">
          AGENTS
        </text>
        <text x="76" y="482">TUSK INNOVATIONS · TVM · REV B</text>
        <text x="1124" y="482" textAnchor="end">
          CHECKED, NOT GUESSED
        </text>
      </g>
      <line x1="600" y1="30" x2="600" y2="150" stroke="var(--ivory)" strokeOpacity="0.2" strokeDasharray="3 6" />
      <line x1="600" y1="372" x2="600" y2="490" stroke="var(--ivory)" strokeOpacity="0.2" strokeDasharray="3 6" />

      {/* ---- traces ---- */}
      <path className="tr tr--pwr" pathLength={1} style={step(0)} d="M100 120H196" />
      <path className="tr tr--pwr" pathLength={1} style={step(1)} d="M262 110H300" />
      <path className="tr tr--pwr" pathLength={1} style={step(2)} d="M344 110H520L555 145V170" />
      {HW_TRACES.map((d, i) => (
        <path key={d} className="tr" pathLength={1} style={step(i + 2)} d={d} />
      ))}
      {AGENT_TRACES.map((d, i) => (
        <path key={d} id={`net-a${i + 1}`} className="tr" pathLength={1} style={step(i + 4)} d={d} />
      ))}

      {/* signals travelling the agent nets */}
      {AGENT_TRACES.map((_, i) => (
        <circle key={i} className="sig" r="4.5">
          <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${2.2 + i * 0.55}s`} repeatCount="indefinite" calcMode="linear">
            <mpath href={`#net-a${i + 1}`} />
          </animateMotion>
        </circle>
      ))}

      {/* ---- hardware side ---- */}
      {/* VIN pad */}
      <rect x="66" y="104" width="36" height="32" rx="3" fill={GOLD} />
      <text x="66" y="96" fontSize="9" opacity="0.75">
        VIN
      </text>

      {/* U2 regulator */}
      <g className="pop" style={step(2)}>
        <rect x="196" y="88" width="66" height="44" rx="3" fill={BODY} />
        {[96, 110, 124].map((y) => (
          <rect key={y} x="186" y={y - 4} width="12" height="8" fill={GOLD} />
        ))}
        <rect x="260" y="98" width="12" height="24" fill={GOLD} />
        <text x="229" y="114" fontSize="9.5" textAnchor="middle">
          U2
        </text>
        <text x="196" y="80" fontSize="8.5" opacity="0.7">
          3V3 REG
        </text>
      </g>

      {/* L1 inductor */}
      <g className="pop" style={step(3)}>
        <rect x="300" y="88" width="44" height="44" rx="5" fill="#2a2d2b" />
        <circle cx="322" cy="110" r="14" fill="none" stroke="#575c58" strokeWidth="3" />
        <text x="300" y="80" fontSize="8.5" opacity="0.7">
          L1
        </text>
      </g>

      <Cap x={376} y={126} label="C1" />
      <Cap x={440} y={126} label="C2" />

      {/* J1 connector */}
      <g className="pop" style={step(1)}>
        <rect x="58" y="254" width="50" height="74" rx="3" fill="none" stroke="var(--ivory)" strokeOpacity="0.5" />
        {[271, 284, 297, 310].map((y) => (
          <g key={y}>
            <circle cx="88" cy={y} r="5.6" fill={GOLD} />
            <circle cx="88" cy={y} r="2.2" fill="var(--mask)" />
          </g>
        ))}
        <text x="58" y="246" fontSize="9" opacity="0.75">
          J1 · UART / SWD
        </text>
      </g>

      {/* test points */}
      {[150, 186, 222].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="392" r="7" fill={GOLD} />
          <circle cx={x} cy="392" r="2.6" fill="var(--mask)" />
          <text x={x} y="415" fontSize="8" opacity="0.65" textAnchor="middle">
            TP{i + 1}
          </text>
        </g>
      ))}

      {/* U3 sensor */}
      <g className="pop" style={step(5)}>
        {[315, 335].map((x) => (
          <rect key={x} x={x - 4} y="386" width="8" height="8" fill={GOLD} />
        ))}
        {[405, 415, 425].map((y) => (
          <rect key={y} x="350" y={y - 3} width="9" height="6" fill={GOLD} />
        ))}
        <rect x="300" y="392" width="52" height="48" rx="3" fill={BODY} />
        <circle cx="308" cy="400" r="2" fill="var(--ivory)" opacity="0.7" />
        <text x="326" y="421" fontSize="9.5" textAnchor="middle">
          U3
        </text>
        <text x="300" y="455" fontSize="8.5" opacity="0.7">
          IMU
        </text>
      </g>

      {/* Y1 crystal */}
      <g className="pop" style={step(6)}>
        <rect x="560" y="398" width="80" height="26" rx="13" fill="#b9bdb8" />
        <rect x="566" y="402" width="68" height="18" rx="9" fill="#d9dcd7" />
        <text x="600" y="442" fontSize="8.5" opacity="0.7" textAnchor="middle">
          Y1 · 16 MHz
        </text>
      </g>
      <Cap x={520} y={398} label="" v />
      <Cap x={668} y={398} label="" v />

      {/* ---- U1 controller ---- */}
      <g>
        {PIN.map((p) => (
          <g key={p}>
            <rect x="508" y={p - 3.5} width="19" height="7" fill={GOLD} />
            <rect x="673" y={p - 3.5} width="19" height="7" fill={GOLD} />
            <rect x={p + 340 - 3.5} y="168" width="7" height="19" fill={GOLD} />
            <rect x={p + 340 - 3.5} y="333" width="7" height="19" fill={GOLD} />
          </g>
        ))}
        <rect x="525" y="185" width="150" height="150" rx="6" fill={BODY} />
        <rect x="525" y="185" width="150" height="150" rx="6" fill="none" stroke="#1d3a2d" />
        <circle cx="541" cy="201" r="4" fill="var(--ivory)" opacity="0.75" />
        {/* the mark, etched on the package */}
        <g transform="translate(582 212) scale(0.054)" fill="var(--copper)">
          <path d="M300 285H688C628 322 582 367 545 420H300Z" transform="translate(-300 -285)" />
          <path
            d="M956 285V420H872C764 420 688 498 688 624V972C598 846 540 706 540 592C540 404 694 285 884 285Z"
            transform="translate(-300 -285)"
          />
        </g>
        <text x="600" y="282" fontSize="13" textAnchor="middle" letterSpacing="2.4" fontWeight="600">
          TUSK
        </text>
        <text x="600" y="300" fontSize="8.5" textAnchor="middle" letterSpacing="1.4" opacity="0.7">
          U1 · ORCHESTRATOR
        </text>
      </g>

      {/* ---- agent ICs ---- */}
      {AGENT_CHIPS.map((c, i) => (
        <g key={c.ref} className="pop" style={step(i + 8)}>
          {[-18, 0, 18].map((dy) => (
            <g key={dy}>
              <rect x={c.x - 12} y={c.y + dy - 3.5} width="14" height="7" fill={GOLD} />
              <rect x={c.x + 118} y={c.y + dy - 3.5} width="14" height="7" fill={GOLD} />
            </g>
          ))}
          <rect x={c.x} y={c.y - 28} width="120" height="56" rx="4" fill={BODY} />
          <circle cx={c.x + 10} cy={c.y - 18} r="2.4" fill="var(--ivory)" opacity="0.7" />
          <text x={c.x + 60} y={c.y - 1} fontSize="11.5" textAnchor="middle" letterSpacing="1.6" fontWeight="600">
            {c.name}
          </text>
          <text x={c.x + 60} y={c.y + 15} fontSize="8.5" textAnchor="middle" letterSpacing="1.2" style={{ fill: 'var(--gold)' }}>
            {c.ref}
          </text>
        </g>
      ))}
    </svg>
  );
}
