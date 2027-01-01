import { describe, it, expect } from 'vitest';
import {
  vec3, createCollider, collideSpheres, collideSphereBox, collideBoxes,
  aabbOverlap, CollisionTracker, resolveCollision,
} from './colliders';

const sphere = (id: string, bodyId: string, r: number, offset = vec3()) =>
  createCollider(id, 'sphere', bodyId, vec3(r), offset) as any;
const box = (id: string, bodyId: string, hx: number, hy: number, hz: number, offset = vec3()) =>
  createCollider(id, 'box', bodyId, vec3(hx, hy, hz), offset) as any;

describe('colliders events', () => {
  it('sphere-sphere detects collision', () => {
    const a = sphere('a', 'b1', 1);
    const b = sphere('b', 'b2', 1);
    const c = collideSpheres(a, b, vec3(0, 0, 0), vec3(1, 0, 0));
    expect(c).not.toBeNull();
    expect(c!.depth).toBeCloseTo(1); // 2 - 1
    expect(c!.normal.x).toBeCloseTo(1);
  });

  it('sphere-sphere no collision when far', () => {
    const a = sphere('a', 'b1', 1);
    const b = sphere('b', 'b2', 1);
    expect(collideSpheres(a, b, vec3(0, 0, 0), vec3(5, 0, 0))).toBeNull();
  });

  it('sphere-box detects collision', () => {
    const s = sphere('s', 'b1', 0.5);
    const bx = box('bx', 'b2', 1, 1, 1);
    const c = collideSphereBox(s, bx, vec3(0, 0, 0), vec3(0, 0, 0));
    expect(c).not.toBeNull();
    expect(c!.depth).toBeGreaterThan(0);
  });

  it('sphere-box no collision when outside', () => {
    const s = sphere('s', 'b1', 0.5);
    const bx = box('bx', 'b2', 1, 1, 1);
    expect(collideSphereBox(s, bx, vec3(5, 0, 0), vec3(0, 0, 0))).toBeNull();
  });

  it('box-box detects overlap', () => {
    const a = box('a', 'b1', 1, 1, 1);
    const b = box('b', 'b2', 1, 1, 1);
    const c = collideBoxes(a, b, vec3(0, 0, 0), vec3(1, 0, 0));
    expect(c).not.toBeNull();
    expect(c!.depth).toBeCloseTo(1); // overlap = 2 - 1
  });

  it('box-box no collision when separated', () => {
    const a = box('a', 'b1', 1, 1, 1);
    const b = box('b', 'b2', 1, 1, 1);
    expect(collideBoxes(a, b, vec3(0, 0, 0), vec3(5, 0, 0))).toBeNull();
  });

  it('aabbOverlap quick check', () => {
    const a = box('a', 'b1', 1, 1, 1);
    const b = box('b', 'b2', 1, 1, 1);
    expect(aabbOverlap(a, b, vec3(0, 0, 0), vec3(1, 0, 0))).toBe(true);
    expect(aabbOverlap(a, b, vec3(0, 0, 0), vec3(5, 0, 0))).toBe(false);
  });

  it('CollisionTracker detects enter/stay/exit', () => {
    const tracker = new CollisionTracker();
    const s1 = sphere('a', 'b1', 1);
    const s2 = sphere('b', 'b2', 1);

    // First frame: collision
    const c1 = collideSpheres(s1, s2, vec3(0, 0, 0), vec3(1, 0, 0))!;
    tracker.update([c1]);
    let events = tracker.getEvents();
    expect(events.filter((e) => e.type === 'enter')).toHaveLength(1);

    // Second frame: still colliding
    tracker.update([c1]);
    events = tracker.getEvents();
    expect(events.filter((e) => e.type === 'stay')).toHaveLength(1);
    expect(events.filter((e) => e.type === 'enter')).toHaveLength(0);

    // Third frame: separated
    tracker.update([]);
    events = tracker.getEvents();
    expect(events.filter((e) => e.type === 'exit')).toHaveLength(1);
  });

  it('resolveCollision applies impulse', () => {
    const bodyA = { velocity: vec3(5, 0, 0), inverseMass: 1 };
    const bodyB = { velocity: vec3(-5, 0, 0), inverseMass: 1 };
    const collision = {
      a: 'a', b: 'b',
      point: vec3(0, 0, 0),
      normal: vec3(1, 0, 0),
      depth: 0.5,
      impulse: vec3(0.5, 0, 0),
    };
    const impulse = resolveCollision(bodyA, bodyB, collision);
    expect(impulse.x).toBeGreaterThan(0);
    // Velocities should be modified
    expect(bodyA.velocity.x).not.toBe(5);
    expect(bodyB.velocity.x).not.toBe(-5);
  });
});
