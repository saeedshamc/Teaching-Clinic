// Physics fundamentals — rigid body simulation concepts.

export interface Vec3 { x: number; y: number; z: number }
export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const add = (a: Vec3, b: Vec3): Vec3 => vec3(a.x + b.x, a.y + b.y, a.z + b.z);
export const sub = (a: Vec3, b: Vec3): Vec3 => vec3(a.x - b.x, a.y - b.y, a.z - b.z);
export const scale = (v: Vec3, s: number): Vec3 => vec3(v.x * s, v.y * s, v.z * s);
export const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const cross = (a: Vec3, b: Vec3): Vec3 => vec3(
  a.y * b.z - a.z * b.y,
  a.z * b.x - a.x * b.z,
  a.x * b.y - a.y * b.x,
);
export const length = (v: Vec3): number => Math.hypot(v.x, v.y, v.z);
export const normalize = (v: Vec3): Vec3 => {
  const l = length(v);
  return l > 0 ? scale(v, 1 / l) : vec3();
};

export type BodyType = 'dynamic' | 'fixed' | 'kinematic';

export interface RigidBody {
  id: string;
  type: BodyType;
  position: Vec3;
  velocity: Vec3;
  acceleration: Vec3;
  rotation: Vec3; // euler for simplicity
  angularVelocity: Vec3;
  mass: number;
  inverseMass: number;
  restitution: number; // bounciness 0..1
  friction: number;
  gravityScale: number;
  forces: Vec3;
  torques: Vec3;
}

export const GRAVITY: Vec3 = vec3(0, -9.81, 0);

export function createRigidBody(id: string, type: BodyType = 'dynamic', position = vec3()): RigidBody {
  const mass = type === 'fixed' ? Infinity : 1;
  return {
    id, type, position, velocity: vec3(), acceleration: vec3(),
    rotation: vec3(), angularVelocity: vec3(),
    mass, inverseMass: type === 'fixed' ? 0 : 1 / mass,
    restitution: 0.3, friction: 0.5, gravityScale: 1,
    forces: vec3(), torques: vec3(),
  };
}

// Apply force to body (accumulates until step).
export function applyForce(body: RigidBody, force: Vec3) {
  if (body.type === 'fixed') return;
  body.forces = add(body.forces, force);
}

export function applyImpulse(body: RigidBody, impulse: Vec3) {
  if (body.type === 'fixed') return;
  body.velocity = add(body.velocity, scale(impulse, body.inverseMass));
}

// Integrate one physics step (semi-implicit Euler).
export function stepBody(body: RigidBody, dt: number, gravity = GRAVITY) {
  if (body.type === 'fixed') return;
  if (body.type === 'kinematic') {
    body.position = add(body.position, scale(body.velocity, dt));
    return;
  }

  // F = ma → a = F/m + g
  const gravityForce = scale(gravity, body.mass * body.gravityScale);
  const totalForce = add(add(body.forces, gravityForce), scale(body.acceleration, body.mass));
  const accel = scale(totalForce, body.inverseMass);

  body.velocity = add(body.velocity, scale(accel, dt));
  body.position = add(body.position, scale(body.velocity, dt));

  // Clear accumulated forces
  body.forces = vec3();
  body.torques = vec3();
}

// Kinetic energy.
export function kineticEnergy(body: RigidBody): number {
  return 0.5 * body.mass * dot(body.velocity, body.velocity);
}

// Potential energy (relative to y=0).
export function potentialEnergy(body: RigidBody, gravity = GRAVITY): number {
  return -body.mass * body.gravityScale * dot(gravity, body.position);
}

// Sleeping: body sleeps when energy below threshold.
export class SleepSystem {
  private asleep = new Set<string>();
  private energy = new Map<string, number>();

  update(body: RigidBody) {
    const ke = kineticEnergy(body);
    const pe = Math.abs(potentialEnergy(body));
    const total = ke + pe * 0.001; // scale PE contribution
    this.energy.set(body.id, total);
    if (total < 0.01 && !this.asleep.has(body.id)) {
      this.asleep.add(body.id);
      body.velocity = vec3();
    }
  }

  isAsleep(id: string) { return this.asleep.has(id); }
  wake(id: string) { this.asleep.delete(id); }
}
