import { describe, it, expect } from 'vitest';
import { meshConfigFromProps, nextAnimState, scaleForState, easeOutCubic, FrameSimulator, simulateLerp } from './testing';

describe('r3f testing', () => {
  it('config defaults', () => {
    expect(meshConfigFromProps({}).color).toBe('#ffffff');
  });
  it('config overrides', () => {
    expect(meshConfigFromProps({ scale: 3 }).scale).toBe(3);
  });
  it('anim state', () => {
    expect(nextAnimState('idle', 'enter')).toBe('hover');
    expect(nextAnimState('hover', 'click')).toBe('active');
  });
  it('scale for state', () => {
    const cfg = { hoverScale: 1.5, activeScale: 2, lerpSpeed: 0.1 };
    expect(scaleForState('hover', cfg)).toBe(1.5);
  });
  it('easing', () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
  });
  it('frame simulator', () => {
    const s = new FrameSimulator();
    s.step(); s.step();
    expect(s.getTime()).toBeCloseTo(2 / 60);
  });
  it('lerp converges', () => {
    expect(simulateLerp(0, 10, 0.1, 100)).toBeGreaterThan(9);
  });
});
