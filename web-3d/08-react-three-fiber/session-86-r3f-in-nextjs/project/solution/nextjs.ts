import { describe, it, expect } from 'vitest';

// SSR safety helpers for R3F in Next.js.
// The core problem: Canvas uses browser APIs (WebGL, window) at render time.
// Solution: dynamic import with ssr:false, or 'use client' + lazy.

// Detect whether we're in a browser environment.
export function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

// Decide whether to render the Canvas at all.
export function shouldRenderCanvas(opts: {
  isBrowser: boolean;
  webglAvailable: boolean;
  enabled: boolean;
}): boolean {
  return opts.enabled && opts.isBrowser && opts.webglAvailable;
}

// Feature detection for WebGL2.
export function detectWebGL(): { webgl2: boolean; webgpu: boolean } {
  if (typeof document === 'undefined') return { webgl2: false, webgpu: false };
  const canvas = document.createElement('canvas');
  const gl2 = canvas.getContext('webgl2');
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  const webgpu = !!(nav && 'gpu' in nav);
  return { webgl2: !!gl2, webgpu };
}

// Next.js dynamic import config generator.
export function dynamicImportOptions() {
  return { ssr: false, loading: () => null };
}

// Bundle splitting strategy: keep three.js out of the initial chunk.
interface ChunkPlan {
  main: string[];
  three: string[];
}
export function planChunks(): ChunkPlan {
  return {
    main: ['react', 'react-dom', 'next'],
    three: ['three', '@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
  };
}

// Props that must NOT cross the server/client boundary.
export function stripServerOnlyProps<T extends Record<string, unknown>>(props: T): Partial<T> {
  const { serverOnly, ...rest } = props as T & { serverOnly?: unknown };
  void serverOnly;
  return rest;
}

// Loading state machine for client-only component.
type ClientState = 'ssr-placeholder' | 'hydrating' | 'mounted';
export function nextClientState(current: ClientState, mounted: boolean): ClientState {
  if (current === 'ssr-placeholder' && mounted) return 'hydrating';
  if (current === 'hydrating' && mounted) return 'mounted';
  return current;
}

describe('r3f in nextjs', () => {
  it('isBrowser detects environment', () => {
    // In vitest node env, window may or may not exist; check consistency
    expect(typeof isBrowser()).toBe('boolean');
  });

  it('shouldRenderCanvas gates on all conditions', () => {
    expect(shouldRenderCanvas({ isBrowser: true, webglAvailable: true, enabled: true })).toBe(true);
    expect(shouldRenderCanvas({ isBrowser: false, webglAvailable: true, enabled: true })).toBe(false);
    expect(shouldRenderCanvas({ isBrowser: true, webglAvailable: false, enabled: true })).toBe(false);
    expect(shouldRenderCanvas({ isBrowser: true, webglAvailable: true, enabled: false })).toBe(false);
  });

  it('detectWebGL returns safe defaults', () => {
    const r = detectWebGL();
    expect(typeof r.webgl2).toBe('boolean');
    expect(typeof r.webgpu).toBe('boolean');
  });

  it('dynamicImportOptions disables SSR', () => {
    const o = dynamicImportOptions();
    expect(o.ssr).toBe(false);
  });

  it('planChunks separates three.js from main bundle', () => {
    const p = planChunks();
    expect(p.three).toContain('three');
    expect(p.main).not.toContain('three');
    expect(p.main).toContain('react');
  });

  it('stripServerOnlyProps removes server-only fields', () => {
    const out = stripServerOnlyProps({ a: 1, serverOnly: true });
    expect(out).toEqual({ a: 1 });
    expect('serverOnly' in out).toBe(false);
  });

  it('client state machine transitions', () => {
    expect(nextClientState('ssr-placeholder', true)).toBe('hydrating');
    expect(nextClientState('hydrating', true)).toBe('mounted');
    expect(nextClientState('mounted', true)).toBe('mounted');
    expect(nextClientState('ssr-placeholder', false)).toBe('ssr-placeholder');
  });
});
