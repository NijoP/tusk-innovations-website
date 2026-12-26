import type { CSSProperties } from 'react';
import { AGENTS, STACKUP } from '@/lib/site';
import { Mark } from './Mark';

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/**
 * Two small 3D scenes, drawn with CSS transforms only: no canvas, no library,
 * no JavaScript. They animate on the compositor, hold still for visitors who
 * prefer reduced motion, and are hidden from assistive technology because the
 * text beside them already says what they show.
 */

/** Six plates floating as an exploded board stackup. The open layer slides out. */
export function LayerStack3D() {
  return (
    <div className="lstack" aria-hidden="true">
      <div className="lstack-scene">
        {STACKUP.map((l, i) => (
          <div key={l.layer} className="plate" style={v({ '--i': STACKUP.length - 1 - i })}>
            <span>{l.layer}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Six agents in orbit around the business they work for. */
export function AgentOrbit3D() {
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orbit-tilt">
        <div className="orbit-path" />
        <div className="orbit-path orbit-path--in" />
        <div className="orbit-core">
          <span>
            <Mark />
          </span>
        </div>
        <div className="orbit-spin">
          {AGENTS.map((a, i) => (
            <div key={a.id} className="orbit-node" style={v({ '--a': `${i * 60}deg`, '--na': `${i * -60}deg` })}>
              <div className="orbit-undo">
                <div className="orbit-unspin">
                  <i>{a.name.replace(' agent', '')}</i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
