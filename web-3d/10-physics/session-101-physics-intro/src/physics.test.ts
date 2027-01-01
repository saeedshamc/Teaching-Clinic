import { describe, it, expect } from 'vitest';
import {
  vec3, add, sub, scale, dot, cross, length, normalize,
  createRigidBody, applyForce, applyImpulse, stepBody, kineticEnergy, potentialEnergy,
  SleepSystem, GRAVITY,
} from './physics';

describe('physics intro', () => {
  it('vector operations', () => {
    expect(add(vec3(1, 2, 3), vec3(4, 5, 6))).toEqual(vec3(5, 7, 9));
    expect(sub(vec3(5, 5, 5), vec3(1, 1, 1))).toEqual(vec3(4, 4, 4));
    expect(scale(vec3(1, 2, 3), 2)).toEqual(vec3(2, 4, 6));
    expect(dot(vec3(1, 0, 0), vec3(0, 1, 0))).toBe(0);
    expect(dot(vec3(1, 0, 0), vec3(1, 0, 0))).toBe(1);
    expect(length(vec3(3, 4, 0))).toBe(5);
    expect(normalize(vec3(0, 0, 10))).toEqual(vec3(0, 0, 1));
  });

  it('cross product', () => {
    expect(cross(vec3(1, 0, 0), vec3(0, 1, 0))).toEqual(vec3(0, 0, 1));
    expect(cross(vec3(0, 1, 0), vec3(0, 0, 1))).toEqual(vec3(1, 0, 0));
  });

  it('creates rigid body', () => {
    const b = createRigidBody('box1', 'dynamic', vec3(0, 5, 0));
    expect(b.type).toBe('dynamic');
    expect(b.inverseMass).toBe(1);
    expect(b.restitution).toBeCloseTo(0.3);
  });

  it('fixed body has infinite mass', () => {
    const b = createRigidBody('floor', 'fixed');
    expect(b.inverseMass).toBe(0);
    applyForce(b, vec3(1, 1, 1));
    stepBody(b, 0.016);
    expect(b.position.y).toBe(0); // doesn't move
  });

  it('gravity accelerates body', () => {
    const b = createRigidBody('ball', 'dynamic', vec3(0, 10, 0));
    stepBody(b, 0.1);
    expect(b.velocity.y).toBeLessThan(0);
    expect(b.position.y).toBeLessThan(10);
  });

  it('applyForce accumulates', () => {
    const b = createRigidBody('box', 'dynamic');
    applyForce(b, vec3(10, 0, 0));
    stepBody(b, 0.1);
    expect(b.velocity.x).toBeGreaterThan(0);
    expect(b.forces.x).toBe(0); // cleared after step
  });

  it('applyImpulse changes velocity instantly', () => {
    const b = createRigidBody('box', 'dynamic');
    applyImpulse(b, vec3(0, 5, 0));
    expect(b.velocity.y).toBe(5);
  });

  it('kinematic body moves with velocity only', () => {
    const b = createRigidBody('platform', 'kinematic', vec3(0, 0, 0));
    b.velocity = vec3(1, 0, 0);
    stepBody(b, 0.5);
    expect(b.position.x).toBeCloseTo(0.5);
    expect(b.velocity.y).toBe(0); // no gravity
  });

  it('kinetic energy calculation', () => {
    const b = createRigidBody('ball', 'dynamic');
    b.velocity = vec3(3, 4, 0);
    expect(kineticEnergy(b)).toBeCloseTo(12.5); // 0.5 * 1 * 25
  });

  it('potential energy calculation', () => {
    const b = createRigidBody('ball', 'dynamic', vec3(0, 10, 0));
    // PE = -m * g * dot(g, pos) = -1 * (-9.81) * (-9.81*10)... let me compute
    // dot(GRAVITY, position) = (0)(0) + (-9.81)(10) + (0)(0) = -98.1
    // PE = -mass * gravityScale * dot = -1 * 1 * (-98.1) = 98.1
    expect(potentialEnergy(b)).toBeCloseTo(98.1);
  });

  it('SleepSystem puts low-energy bodies to sleep', () => {
    const sleep = new SleepSystem();
    const b = createRigidBody('box', 'dynamic', vec3(0, 0.001, 0));
    b.velocity = vec3(0.001, 0.001, 0.001);
    sleep.update(b);
    expect(sleep.isAsleep('box')).toBe(true);
    expect(b.velocity.x).toBe(0);
  });

  it('SleepSystem wakes on demand', () => {
    const sleep = new SleepSystem();
    const b = createRigidBody('box', 'dynamic', vec3(0, 0, 0));
    b.velocity = vec3(0.001, 0, 0.001);
    sleep.update(b);
    expect(sleep.isAsleep('box')).toBe(true);
    sleep.wake('box');
    expect(sleep.isAsleep('box')).toBe(false);
  });
});
