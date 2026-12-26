'use client';

import { ReactLenis, type LenisRef } from 'lenis/react';
import { cancelFrame, frame, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { STACKUP } from '@/lib/site';

/**
 * Motion on this site comes from two open-source libraries rather than
 * hand-rolled keyframes: Lenis (inertia scrolling) and Motion (scroll-linked
 * values). Everything here is tied to scroll position; nothing loops.
 */

/** Inertia scrolling for mouse and trackpad. Touch devices keep native scrolling. */
export function SmoothScroll() {
  const ref = useRef<LenisRef>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    const sync = () => setOn(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Lenis is driven from Motion's frame loop so both read the same scroll position.
  useEffect(() => {
    if (!on) return;
    const update = (data: { timestamp: number }) => ref.current?.lenis?.raf(data.timestamp);
    frame.update(update, true);
    return () => cancelFrame(update);
  }, [on]);

  return on ? <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.11, anchors: true }} /> : null;
}

/** Hairline under the header that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.span className="hdr-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />;
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  // The resting grey still meets AA contrast on the page background.
  const color = useTransform(progress, range, ['#7f7f7f', '#f2f2f2']);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

/** A statement that sharpens word by word as it is scrolled through. */
export function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className="wreveal">
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

/** The six-stage process. The stage being read is lit; a rail tracks progress. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.55', 'end 0.55'] });
  const n = STACKUP.length;

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  const now = STACKUP[active] ?? STACKUP[0];

  return (
    <div className="proc">
      <div className="proc-side" aria-hidden="true">
        <p className="proc-count">
          <b key={active}>{String(active + 1).padStart(2, '0')}</b>
          <span>/ {String(n).padStart(2, '0')}</span>
        </p>
        <p className="proc-now">{now?.name}</p>
        <span className="proc-bar">
          <motion.i style={{ scaleX: scrollYProgress }} />
        </span>
      </div>
      <div className="proc-main">
        <span className="proc-rail" aria-hidden="true">
          <motion.i style={{ scaleY: scrollYProgress }} />
        </span>
        <ol ref={ref} className="proc-list">
          {STACKUP.map((l, i) => (
            <li key={l.layer} data-on={i === active}>
              <span className="mono">
                {String(i + 1).padStart(2, '0')} · {l.material}
              </span>
              <h3 className="h2">{l.name}</h3>
              <p>{l.details}</p>
              <ul aria-label="Outputs">
                {l.outputs.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
