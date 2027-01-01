import { describe, it, expect } from 'vitest';
import { RigidBodyDescBuilder, CollisionFilter, needsCCD, SleepController, ForceAccumulator } from './physics';

describe('rapier physics', () => {
  it('builds body desc', () => {
    const d = new RigidBodyDescBuilder().fixed().at(0, 5, 0).build();
    expect(d.type).toBe('fixed');
    expect(d.position[1]).toBe(5);
  });

  it('clamps restitution', () => {
    expect(new RigidBodyDescBuilder().restitution(5).build().restitution).toBe(1);
  });

  it('collision filter', () => {
    const f = new CollisionFilter();
    f.allow('a', 'b');
    expect(f.canCollide({ a: 'a', b: 'b' })).toBe(true);
    expect(f.canCollide({ a: 'a', b: 'c' })).toBe(false);
  });

  it('CCD', () => {
    expect(needsCCD(100, 0.01, 0.016)).toBe(true);
    expect(needsCCD(1, 1, 0.016)).toBe(false);
  });

  it('sleep controller', () => {
    const s = new SleepController();
    s.setEnergy('x', 0.001);
    expect(s.isAsleep('x')).toBe(true);
    s.wake('x');
    expect(s.isAsleep('x')).toBe(false);
  });

  it('force accumulator', () => {
    const f = new ForceAccumulator();
    f.apply(3, 4, 0);
    expect(f.magnitude()).toBe(5);
    f.reset();
    expect(f.magnitude()).toBe(0);
  });
});
