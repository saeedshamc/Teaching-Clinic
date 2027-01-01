import { describe, it, expect } from 'vitest';
import {
  createSpring, setSpringTarget, updateSpring, isSpringSettled, springProgress,
  ScalarSpring, VectorSpring, DragSpring, applyImpulse, springFrequency, dampingRatio,
  SPRING_PRESETS,
} from './spring';

describe('spring physics', () => {
  it('spring converges to target', () => {
    const s = createSpring(0, 10);
    const cfg = SPRING_PRESETS.smooth;
    for (let i = 0; i < 300; i++) updateSpring(s, cfg, 1 / 60);
    expect(s.value).toBeCloseTo(10, 1);
    expect(isSpringSettled(s)).toBe(true);
  });

  it('spring oscillates when underdamped', () => {
    const s = createSpring(0, 10);
    const cfg = SPRING_PRESETS.bouncy; // low damping
    let maxVal = 0;
    for (let i = 0; i < 120; i++) {
      updateSpring(s, cfg, 1 / 60);
      if (s.value > maxVal) maxVal = s.value;
    }
    expect(maxVal).toBeGreaterThan(10); // overshoots
  });

  it('spring does not overshoot when overdamped', () => {
    const s = createSpring(0, 10);
    const cfg = { stiffness: 100, damping: 100, mass: 1 }; // high damping
    let maxVal = 0;
    for (let i = 0; i < 300; i++) {
      updateSpring(s, cfg, 1 / 60);
      if (s.value > maxVal) maxVal = s.value;
    }
    expect(maxVal).toBeLessThanOrEqual(10.1); // no overshoot
  });

  it('setSpringTarget changes target', () => {
    const s = createSpring(0, 5);
    setSpringTarget(s, 10);
    expect(s.target).toBe(10);
  });

  it('springProgress returns 0..1', () => {
    const s = createSpring(0, 10);
    expect(springProgress(s)).toBe(0);
    s.value = 10;
    expect(springProgress(s)).toBe(1);
  });

  it('ScalarSpring works', () => {
    const spring = new ScalarSpring(SPRING_PRESETS.smooth, 0);
    spring.set(5);
    for (let i = 0; i < 200; i++) spring.update(1 / 60);
    expect(spring.value).toBeCloseTo(5, 1);
    expect(spring.settled).toBe(true);
  });

  it('ScalarSpring snap resets', () => {
    const spring = new ScalarSpring(SPRING_PRESETS.smooth, 0);
    spring.set(5);
    spring.update(0.1);
    spring.snap();
    expect(spring.value).toBe(5);
    expect(spring.velocity).toBe(0);
  });

  it('VectorSpring updates all dimensions', () => {
    const vs = new VectorSpring(SPRING_PRESETS.smooth, 3, [0, 0, 0]);
    vs.set([1, 2, 3]);
    for (let i = 0; i < 200; i++) vs.update(1 / 60);
    const val = vs.value;
    expect(val[0]).toBeCloseTo(1, 1);
    expect(val[1]).toBeCloseTo(2, 1);
    expect(val[2]).toBeCloseTo(3, 1);
  });

  it('DragSpring follows target', () => {
    const drag = new DragSpring(SPRING_PRESETS.smooth);
    drag.setTarget(5, 10, -3);
    for (let i = 0; i < 200; i++) drag.update(1 / 60);
    const pos = drag.position;
    expect(pos[0]).toBeCloseTo(5, 1);
    expect(pos[1]).toBeCloseTo(10, 1);
    expect(pos[2]).toBeCloseTo(-3, 1);
  });

  it('applyImpulse adds velocity', () => {
    const s = createSpring(0, 0);
    applyImpulse(s, 5);
    expect(s.velocity).toBe(5);
  });

  it('springFrequency and dampingRatio', () => {
    const cfg = SPRING_PRESETS.smooth;
    expect(springFrequency(cfg)).toBeGreaterThan(0);
    expect(dampingRatio(cfg)).toBeGreaterThan(0);
  });
});
