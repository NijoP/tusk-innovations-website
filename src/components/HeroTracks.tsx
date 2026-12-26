/**
 * The hero visual: the company's two practices as two plain tracks, each a
 * short sequence anyone can read. No circuit imagery, no jargon.
 */

const TRACKS = [
  {
    tag: 'Practice 01',
    title: 'Hardware engineering',
    line: 'From an idea to a product you can hold.',
    steps: [{ label: 'Idea' }, { label: 'Circuit design' }, { label: 'Circuit board' }, { label: 'Firmware' }, { label: 'Tested product' }],
  },
  {
    tag: 'Practice 02',
    title: 'Autonomous AI systems',
    line: 'A team of agents that runs the routine work.',
    steps: [{ label: 'Enquiry' }, { label: 'Quote' }, { label: 'You approve', gate: true }, { label: 'Delivery' }, { label: 'Follow-up' }],
  },
] as const;

export function HeroTracks() {
  return (
    <div className="tracks on-dark">
      {TRACKS.map((t) => (
        <section key={t.title} className="track">
          <header>
            <span className="tag">{t.tag}</span>
            <h2 className="h3">{t.title}</h2>
            <p>{t.line}</p>
          </header>
          <ol>
            {t.steps.map((s, i) => (
              <li key={s.label} data-gate={'gate' in s ? true : undefined}>
                <span className="mono" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <b>{s.label}</b>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
