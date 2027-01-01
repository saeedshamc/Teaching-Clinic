import { describe, it, expect } from 'vitest';

// Physics simulation concepts for Rapier in R3F.
// Rapier itself requires WASM — we model the API surface and test pure logic.

interface RigidBodyDesc {
  type: 'dynamic' | 'fixed' | 'kinematicPosition' | 'kinematicVelocity';
  position: [number, number, number];
  rotation?: [number, number, number, number]; // quaternion
  mass?: number;
  restitution?: number; // bounciness 0..1
  friction?: number;
  linearDamping?: number;
  angularDamping?: number;
}

export class RigidBodyDescBuilder {
  private desc: Partial<RigidBodyDesc> = { type: 'dynamic', position: [0, 0, 0] };

  dynamic() { this.desc.type = 'dynamic'; return this; }
  fixed() { this.desc.type = 'fixed'; return this; }
  kinematicPosition() { this.desc.type = 'kinematicPosition'; return this; }
  at(x: number, y: number, z: number) { this.desc.position = [x, y, z]; return this; }
  restitution(v: number) { this.desc.restitution = Math.max(0, Math.min(1, v)); return this; }
  friction(v: number) { this.desc.friction = Math.max(0, v); return this; }
  mass(m: number) { this.desc.mass = m; return this; }
  damping(lin: number, ang = lin) { this.desc.linearDamping = lin; this.desc.angularDamping = ang; return this; }

  build(): RigidBodyDesc {
    return this.desc as RigidBodyDesc;
  }
}

// Collision event filtering: which collider pairs generate events.
interface CollisionPair { a: string; b: string }
export class CollisionFilter {
  private rules: { a: string; b: string; groups: number }[] = [];

  allow(a: string, b: string, groups = 0xffff) {
    this.rules.push({ a, b, groups });
  }

  canCollide(pair: CollisionPair): boolean {
    return this.rules.some(
      (r) => (r.a === pair.a && r.b === pair.b) || (r.a === pair.b && r.b === pair.a)
    );
  }
}

// CCD (continuous collision detection) decision.
export function needsCCD(speed: number, size: number, frameDt: number): boolean {
  // tunneling happens if object moves more than its size in one frame
  return speed * frameDt > size;
}

// Sleep/wake: bodies sleep when below energy threshold.
export class SleepController {
  private asleep = new Map<string, boolean>();
  private energy = new Map<string, number>();

  setEnergy(id: string, e: number) {
    this.energy.set(id, e);
    this.asleep.set(id, e < 0.01); // threshold
  }
  isAsleep(id: string): boolean { return this.asleep.get(id) ?? false; }
  wake(id: string) { this.asleep.set(id, false); this.energy.set(id, 1); }
}

// Force accumulation helper (applyImpulse style).
export class ForceAccumulator {
  private fx = 0; private fy = 0; private fz = 0;
  apply(fx: number, fy: number, fz: number) {
    this.fx += fx; this.fy += fy; this.fz += fz;
  }
  applyImpulse(ix: number, iy: number, iz: number) {
    this.fx += ix; this.fy += iy; this.fz += iz;
  }
  reset() { this.fx = 0; this.fy = 0; this.fz = 0; }
  magnitude(): number { return Math.hypot(this.fx, this.fy, this.fz); }
}

describe('rapier physics concepts', () => {
  it('RigidBodyDescBuilder builds dynamic body', () => {
    const d = new RigidBodyDescBuilder().dynamic().at(1, 2, 3).restitution(0.8).friction(0.5).build();
    expect(d.type).toBe('dynamic');
    expect(d.position).toEqual([1, 2, 3]);
    expect(d.restitution).toBeCloseTo(0.8);
    expect(d.friction).toBeCloseTo(0.5);
  });

  it('restitution is clamped 0..1', () => {
    const d = new RigidBodyDescBuilder().restitution(2).build();
    expect(d.restitution).toBe(1);
    const d2 = new RigidBodyDescBuilder().restitution(-1).build();
    expect(d2.restitution).toBe(0);
  });

  it('CollisionFilter checks allowed pairs bidirectionally', () => {
    const f = new CollisionFilter();
    f.allow('player', 'enemy');
    expect(f.canCollide({ a: 'player', b: 'enemy' })).toBe(true);
    expect(f.canCollide({ a: 'enemy', b: 'player' })).toBe(true);
    expect(f.canCollide({ a: 'player', b: 'wall' })).toBe(false);
  });

  it('needsCCD detects tunneling risk', () => {
    // 10 m/s * 1/60s = 0.167m moved per frame
    expect(needsCCD(10, 0.1, 1 / 60)).toBe(true);  // moves 0.167 > 0.1
    expect(needsCCD(10, 1.0, 1 / 60)).toBe(false); // moves 0.167 < 1.0
    expect(needsCCD(0.5, 0.1, 1 / 60)).toBe(false);
  });

  it('SleepController sleeps low-energy bodies and wakes on demand', () => {
    const s = new SleepController();
    s.setEnergy('ball', 0.005);
    expect(s.isAsleep('ball')).toBe(true);
    s.wake('ball');
    expect(s.isAsleep('ball')).toBe(false);
  });

  it('ForceAccumulator sums forces and resets', () => {
    const f = new ForceAccumulator();
    f.apply(1, 0, 0);
    f.applyImpulse(0, 2, 0);
    expect(f.magnitude()).toBeCloseTo(Math.hypot(1, 2, 0));
    f.reset();
    expect(f.magnitude()).toBe(0);
  });
});
