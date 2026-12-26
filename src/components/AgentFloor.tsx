'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AGENTS, SCENARIOS, type ScenarioStep } from '@/lib/site';

const STEP_MS = 1500;

const label = (who: ScenarioStep['agent']) =>
  who === 'customer' ? 'Customer' : who === 'owner' ? 'You' : (AGENTS.find((a) => a.id === who)?.name.replace(' agent', '') ?? who);

/**
 * A scripted walk-through of an agent team at work. It plays when scrolled
 * into view, and stops at every approval gate until the visitor approves it —
 * the same rule the real systems follow.
 */
export function AgentFloor() {
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(1);
  const [approved, setApproved] = useState<number[]>([]);
  const [active, setActive] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scenario = SCENARIOS[idx]!;
  const steps = scenario.steps;
  const last = steps[shown - 1];
  const waiting = Boolean(last?.gate) && !approved.includes(shown - 1);
  const done = shown >= steps.length && !waiting;

  // Only run while the demo is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(Boolean(e?.isIntersecting)), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || waiting || shown >= steps.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setShown((n) => n + 1), reduce ? 0 : STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, waiting, shown, steps.length]);

  const select = useCallback((i: number) => {
    setIdx(i);
    setShown(1);
    setApproved([]);
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + SCENARIOS.length) % SCENARIOS.length;
    select(n);
    tabRefs.current[n]?.focus();
  };

  const seen = useMemo(() => new Set(steps.slice(0, shown).map((s) => s.agent)), [steps, shown]);
  const current = last?.agent;

  return (
    <div className="floor" ref={rootRef}>
      <div className="floor-tabs" role="tablist" aria-label="Scenarios">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={i === idx}
            aria-controls="floor-panel"
            tabIndex={i === idx ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="floor-body" id="floor-panel" role="tabpanel" aria-labelledby={`tab-${scenario.id}`}>
        <ul className="crew" aria-label="Agent team">
          {AGENTS.map((a) => (
            <li key={a.id} className="chip" data-on={current === a.id} data-seen={seen.has(a.id)}>
              <span className="mono">{a.ref}</span>
              <b>{a.name}</b>
              <span className="job">{a.job}</span>
            </li>
          ))}
        </ul>

        <div className="log">
          <div className="log-head">
            <div>
              <span className="mono sector">Example · {scenario.sector}</span>
              <h3>{scenario.title}</h3>
            </div>
            <button type="button" onClick={() => select(idx)} aria-label="Replay this scenario">
              ↻ Replay
            </button>
          </div>
          <ol aria-live="polite">
            {steps.slice(0, shown).map((s, i) => {
              const isGate = Boolean(s.gate);
              const ok = approved.includes(i);
              return (
                <li key={`${scenario.id}-${i}`} data-who={s.agent}>
                  <span className="who">{label(s.agent)}</span>
                  <div>
                    <p>{s.text}</p>
                    {isGate ? (
                      <div className="gate">
                        {ok ? (
                          <span className="mono">✓ Approved by you</span>
                        ) : (
                          <>
                            <button type="button" className="btn btn--ivory btn--sm" onClick={() => setApproved((a) => [...a, i])}>
                              Approve
                            </button>
                            <span className="mono">Waiting for a person</span>
                          </>
                        )}
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="log-foot mono">
            {done ? 'Done · every step logged' : waiting ? 'Paused at approval gate' : 'Running…'} — illustrative scenario, not client data
          </p>
        </div>
      </div>
    </div>
  );
}
