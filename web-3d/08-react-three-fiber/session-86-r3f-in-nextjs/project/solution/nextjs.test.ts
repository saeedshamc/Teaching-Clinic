import { describe, it, expect } from 'vitest';
import { shouldRenderCanvas, dynamicImportOptions, planChunks, stripServerOnlyProps, nextClientState } from './nextjs';

describe('r3f nextjs', () => {
  it('gates canvas render', () => {
    expect(shouldRenderCanvas({ isBrowser: true, webglAvailable: true, enabled: true })).toBe(true);
    expect(shouldRenderCanvas({ isBrowser: false, webglAvailable: true, enabled: true })).toBe(false);
  });
  it('dynamic import ssr false', () => {
    expect(dynamicImportOptions().ssr).toBe(false);
  });
  it('chunks split', () => {
    const p = planChunks();
    expect(p.three.length).toBeGreaterThan(0);
    expect(p.main).toContain('react');
  });
  it('strips server props', () => {
    expect(stripServerOnlyProps({ x: 1, serverOnly: true } as any)).toEqual({ x: 1 });
  });
  it('state machine', () => {
    expect(nextClientState('ssr-placeholder', true)).toBe('hydrating');
    expect(nextClientState('mounted', true)).toBe('mounted');
  });
});
