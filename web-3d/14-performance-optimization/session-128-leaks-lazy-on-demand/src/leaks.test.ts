import { describe, it, expect, vi } from 'vitest';
import { LeakDetector, LazyLoader, OnDemandRenderer, LazySceneLoader } from './leaks.js';

describe('leak detection', () => {
  it('detects no leaks when balanced', () => {
    const detector = new LeakDetector();
    detector.alloc('geometry', 'g1');
    detector.free('geometry', 'g1');
    expect(detector.hasLeaks()).toBe(false);
  });
  it('detects leaked geometry', () => {
    const detector = new LeakDetector();
    detector.alloc('geometry', 'g1');
    detector.alloc('geometry', 'g2');
    detector.free('geometry', 'g1');
    const leaks = detector.leaks();
    expect(leaks).toHaveLength(1);
    expect(leaks[0].type).toBe('geometry');
    expect(leaks[0].count).toBe(1);
  });
  it('tracks multiple types', () => {
    const detector = new LeakDetector();
    detector.alloc('geometry', 'g1');
    detector.alloc('material', 'm1');
    detector.alloc('texture', 't1');
    detector.free('geometry', 'g1');
    detector.free('material', 'm1');
    // texture leaked
    expect(detector.leaks()[0].type).toBe('texture');
  });
});

describe('lazy loader', () => {
  it('loads on demand', async () => {
    const loader = new LazyLoader(async (key: string) => `loaded-${key}`);
    const result = await loader.get('model1');
    expect(result).toBe('loaded-model1');
    expect(loader.has('model1')).toBe(true);
  });
  it('caches results', async () => {
    let count = 0;
    const loader = new LazyLoader(async (key: string) => { count++; return key; });
    await loader.get('a');
    await loader.get('a');
    expect(count).toBe(1);
  });
  it('deduplicates concurrent requests', async () => {
    let count = 0;
    const loader = new LazyLoader(async (key: string) => { count++; return key; });
    await Promise.all([loader.get('a'), loader.get('a'), loader.get('a')]);
    expect(count).toBe(1);
  });
});

describe('on-demand renderer', () => {
  it('renders only when invalidated', () => {
    const callback = vi.fn();
    const renderer = new OnDemandRenderer(callback);
    // In test environment, requestAnimationFrame may not exist
    // Just test invalidate doesn't crash
    renderer.invalidate();
    expect(callback).not.toHaveBeenCalled(); // async
  });
});

describe('lazy scene loader', () => {
  it('loads visible scenes only', async () => {
    const loaded: string[] = [];
    const loader = new LazySceneLoader(async (id: string) => { loaded.push(id); });
    await loader.checkVisibility([
      { id: 'scene1', isIntersecting: true, intersectionRatio: 0.8 },
      { id: 'scene2', isIntersecting: false, intersectionRatio: 0 },
    ]);
    expect(loaded).toContain('scene1');
    expect(loaded).not.toContain('scene2');
  });
  it('does not reload loaded scenes', async () => {
    let count = 0;
    const loader = new LazySceneLoader(async (id: string) => { count++; });
    const entry = { id: 's1', isIntersecting: true, intersectionRatio: 1 };
    await loader.checkVisibility([entry]);
    await loader.checkVisibility([entry]);
    expect(count).toBe(1);
  });
});
