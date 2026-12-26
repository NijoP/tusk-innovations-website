'use client';

import dynamic from 'next/dynamic';
import { Component, type ReactNode } from 'react';

// The WebGL viewer is loaded after the page is readable, never on the server.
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

/** A real exported 3D model, sitting directly on the page. */
export function Scene({ src, label }: { src: string; label: string }) {
  return (
    <div className="scene" role="img" aria-label={label}>
      <Safe>
        <Scene3D src={src} />
      </Safe>
    </div>
  );
}
