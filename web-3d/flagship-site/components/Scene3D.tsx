'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// WebGL feature detection — no canvas means no 3D, show the fallback UI.
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => <div className="scene-fallback" role="status">Loading 3D experience…</div>,
});

export default function Scene3D() {
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(supportsWebGL() && !prefersReducedMotion());
    setReady(true);
  }, []);

  if (!ready) return <div className="scene-fallback" aria-hidden="true" />;
  if (!enabled) {
    return (
      <div className="scene-fallback" role="img" aria-label="Abstract aurora gradient — interactive 3D disabled">
        <div className="aurora-static" />
      </div>
    );
  }
  return <HeroScene />;
}
