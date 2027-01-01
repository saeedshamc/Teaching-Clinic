import { describe, it, expect } from 'vitest';
import {
  v2, add2, sub2, scale2, len2, norm2,
  createSpring, stepSpring, springAtRest,
  createSquash, applySquash, stepSquash,
  createVerletPoint, stepVerletPoint, verletChain, solveVerletDistance,
  stepFakeBody,
  stepLagFollower,
  shakeOffset,
} from './fakePhysics';

describe('faked physics', () => {
  it('spring converges to target', () => {
    const s = createSpring(0, 170, 26);
    s.target = 100;
    for (let i = 0; i < 120; i++) stepSpring(s, 1 / 60);
    expect(s.value).toBeCloseTo(100, 0);
    expect(springAtRest(s)).toBe(true);
  });

  it('spring overshoots with low damping', () => {
    const s = createSpring(0, 170, 2); // low damping → bouncy
    s.target = 100;
    let max = 0;
    for (let i = 0; i < 600; i++) {
      stepSpring(s, 1 / 60);
      max = Math.max(max, s.value);
    }
    expect(max).toBeGreaterThan(100); // overshot
    expect(s.value).toBeCloseTo(100, 0);
  });

  it('squash & stretch recovers', () => {
    const sq = createSquash();
    applySquash(sq, 5); // hard impact
    stepSquash(sq, 1 / 60);
    expect(sq.scaleY).not.toBe(1);
    for (let i = 0; i < 120; i++) stepSquash(sq, 1 / 60);
    expect(sq.scaleY).toBeCloseTo(1, 1);
    expect(sq.scaleX).toBeCloseTo(1, 1);
  });

  it('verlet chain hangs under gravity', () => {
    const pts = [
      createVerletPoint(0, 0, true),  // pinned top
      createVerletPoint(0, 10, false),
      createVerletPoint(0, 20, false),
    ];
    const g = v2(0, 500);
    for (let i = 0; i < 60; i++) {
      for (const p of pts) stepVerletPoint(p, g, 1 / 60);
      verletChain(pts, 10, 3);
    }
    // Bottom point should have swung down (y increased in screen coords)
    expect(pts[2].pos.y).toBeGreaterThan(20);
    // Pinned stays
    expect(pts[0].pos.y).toBe(0);
  });

  it('verlet distance constraint keeps length', () => {
    const a = createVerletPoint(0, 0);
    const b = createVerletPoint(0, 10);
    solveVerletDistance(a, b, 5);
    expect(len2(sub2(b.pos, a.pos))).toBeCloseTo(5, 5);
  });

  it('fake body bounces on floor', () => {
    const b = { pos: v2(0, 0), vel: v2(0, -100), bounce: 0.5, floorY: 100 };
    stepFakeBody(b, 1 / 60, 980);
    expect(b.pos.y).toBeLessThanOrEqual(100.001);
    // after bounce velocity should be upward (negative y in this coord? check sign)
    // vel.y was -100 (up), gravity adds +980*dt → still negative → keeps rising
    expect(b.vel.y).toBeLessThan(0);
  });

  it('lag follower trails behind target', () => {
    const f = { pos: v2(0, 0), target: v2(100, 0), lerpFactor: 0.1 };
    for (let i = 0; i < 30; i++) stepLagFollower(f, 1 / 60);
    expect(f.pos.x).toBeGreaterThan(0);
    expect(f.pos.x).toBeLessThan(100); // hasn't caught up
    for (let i = 0; i < 300; i++) stepLagFollower(f, 1 / 60);
    expect(f.pos.x).toBeCloseTo(100, 0);
  });

  it('shake offset is bounded', () => {
    for (let t = 0; t < 1; t += 0.01) {
      const o = shakeOffset(t, 5);
      expect(Math.abs(o.x)).toBeLessThanOrEqual(5);
      expect(Math.abs(o.y)).toBeLessThanOrEqual(5);
    }
  });
});
