import { describe, it, expect } from 'vitest';
import { FrameUpdater, StateUpdater, propsEqual, shouldInstance } from './performance';

describe('r3f performance', () => {
  it('exports work', () => {
    const f = new FrameUpdater();
    f.tick(0.016);
    expect(f.frames).toBe(1);
    expect(f.renders).toBe(0);
  });

  it('StateUpdater re-renders', () => {
    const s = new StateUpdater();
    s.tick(0.016);
    expect(s.renders).toBe(1);
  });

  it('propsEqual shallow compare', () => {
    expect(propsEqual({}, {})).toBe(true);
    expect(propsEqual({ x: 1 }, { x: 1 })).toBe(true);
    expect(propsEqual({ x: 1 }, { x: 2 })).toBe(false);
  });

  it('shouldInstance thresholds', () => {
    expect(shouldInstance({ count: 51, static: false })).toBe(true);
    expect(shouldInstance({ count: 10, static: false })).toBe(false);
  });
});
