import { describe, it, expect } from 'vitest';
import { FakeLoader, ProgressTracker, resolveView } from './loading';

describe('suspense loading', () => {
  it('FakeLoader is exported and works', async () => {
    const l = new FakeLoader();
    const r = await l.load('/m.glb', 100);
    expect((r as { url: string }).url).toBe('/m.glb');
    expect(l.isDone('/m.glb')).toBe(true);
  });

  it('ProgressTracker tracks correctly', () => {
    const t = new ProgressTracker();
    t.register('/a'); t.register('/b');
    t.setProgress('/a', 0.5, false);
    t.setProgress('/a', 1, true);
    expect(t.fraction()).toBe(0.5);
  });

  it('resolveView states', () => {
    expect(resolveView('ready', 'f', 'c')).toBe('c');
    expect(resolveView('loading', 'f', 'c')).toBe('f');
    expect(resolveView('error', 'f', 'c', 'oops')).toBe('oops');
  });
});
