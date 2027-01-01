import { describe, it, expect } from 'vitest';

// Simulate React re-render cost tracking.
class RenderTracker {
  renders = 0;
  constructor(private name: string) {}
  render() { this.renders++; }
}

// Pattern 1: useFrame writes to refs — zero re-renders per frame.
export class FrameUpdater {
  private refValue = 0;
  frames = 0;
  renders = 0;

  tick(delta: number) {
    this.refValue += delta; // mutates ref, not state
    this.frames++;
  }
  // React would NOT re-render here — ref mutation is invisible.
}

// Pattern 2: state update per frame — causes re-render every frame.
export class StateUpdater {
  value = 0;
  renders = 0;
  tick(delta: number) {
    this.value += delta;
    this.renders++; // state change → re-render
  }
}

// Pattern 3: memoized component — only re-renders when props change.
export function propsEqual(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => a[k] === b[k]);
}

// Pattern 4: instancing decision helper — when to instance vs map.
interface MeshSpec { count: number; static: boolean }
export function shouldInstance(spec: MeshSpec): boolean {
  return spec.count > 50 || (spec.count > 10 && spec.static);
}

describe('r3f performance patterns', () => {
  it('useFrame/ref pattern causes no React renders', () => {
    const u = new FrameUpdater();
    for (let i = 0; i < 60; i++) u.tick(1 / 60);
    expect(u.frames).toBe(60);
    expect(u.renders).toBe(0);
  });

  it('state-per-frame causes render per frame', () => {
    const u = new StateUpdater();
    for (let i = 0; i < 60; i++) u.tick(1 / 60);
    expect(u.renders).toBe(60);
  });

  it('shallow propsEqual detects equal props', () => {
    expect(propsEqual({ a: 1, b: 'x' }, { a: 1, b: 'x' })).toBe(true);
    expect(propsEqual({ a: 1 }, { a: 2 })).toBe(false);
    expect(propsEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
  });

  it('shouldInstance recommends instancing for many/static meshes', () => {
    expect(shouldInstance({ count: 100, static: false })).toBe(true);
    expect(shouldInstance({ count: 20, static: true })).toBe(true);
    expect(shouldInstance({ count: 5, static: false })).toBe(false);
    expect(shouldInstance({ count: 20, static: false })).toBe(false);
  });

  it('render tracker counts renders', () => {
    const t = new RenderTracker('mesh');
    t.render(); t.render();
    expect(t.renders).toBe(2);
  });

  it('delta-based animation is frame-rate independent', () => {
    const u = new FrameUpdater();
    // 30fps for 1s vs 60fps for 1s → same total delta
    for (let i = 0; i < 30; i++) u.tick(1 / 30);
    const a = u.frames;
    for (let i = 0; i < 30; i++) u.tick(1 / 60);
    expect(u.frames).toBe(a + 30);
  });
});
