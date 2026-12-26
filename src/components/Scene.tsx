'use client';

import dynamic from 'next/dynamic';
import { Component, type ReactNode } from 'react';
import type { SceneKind } from './Scene3D';

// The WebGL code is loaded after the page is readable, never on the server.
const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false });

class Safe extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** A 3D scene in a box whose size is fixed by CSS, so the page never shifts. */
export function Scene({ kind, label }: { kind: SceneKind; label: string }) {
  return (
    <div className="scene" data-kind={kind} role="img" aria-label={label}>
      <Safe>
        <Scene3D kind={kind} />
      </Safe>
    </div>
  );
}
