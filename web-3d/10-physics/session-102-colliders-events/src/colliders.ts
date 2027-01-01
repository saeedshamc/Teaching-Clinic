// Colliders & collision events — shape-based collision detection.

export interface Vec3 { x: number; y: number; z: number }
export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });

export type ColliderType = 'sphere' | 'box' | 'capsule' | 'cylinder' | 'mesh';

export interface Collider {
  id: string;
  type: ColliderType;
  offset: Vec3;      // local offset from body
  size: Vec3;        // half-extents for box, radius for sphere
  bodyId: string;
}

export function createCollider(id: string, type: ColliderType, bodyId: string, size: Vec3, offset = vec3()): Collider {
  return { id, type, bodyId, size, offset };
}

// Sphere collider: center + radius.
export interface SphereCollider extends Collider {
  type: 'sphere';
  size: Vec3; // x = radius
}

// Box collider: center + half extents.
export interface BoxCollider extends Collider {
  type: 'box';
  size: Vec3; // half extents
}

// Collision result.
export interface CollisionResult {
  a: string;      // collider id
  b: string;
  point: Vec3;    // contact point (approximate)
  normal: Vec3;   // collision normal
  depth: number;  // penetration depth
  impulse: Vec3;  // collision impulse
}

// Sphere-sphere collision.
export function collideSpheres(a: SphereCollider, b: SphereCollider, posA: Vec3, posB: Vec3): CollisionResult | null {
  const centerA = { x: posA.x + a.offset.x, y: posA.y + a.offset.y, z: posA.z + a.offset.z };
  const centerB = { x: posB.x + b.offset.x, y: posB.y + b.offset.y, z: posB.z + b.offset.z };
  const dx = centerB.x - centerA.x;
  const dy = centerB.y - centerA.y;
  const dz = centerB.z - centerA.z;
  const dist = Math.hypot(dx, dy, dz);
  const minDist = a.size.x + b.size.x;

  if (dist >= minDist) return null;

  const normal = dist > 0
    ? { x: dx / dist, y: dy / dist, z: dz / dist }
    : { x: 0, y: 1, z: 0 };
  const depth = minDist - dist;
  const point = {
    x: centerA.x + normal.x * a.size.x,
    y: centerA.y + normal.y * a.size.x,
    z: centerA.z + normal.z * a.size.x,
  };

  return {
    a: a.id, b: b.id, point, normal, depth,
    impulse: { x: normal.x * depth, y: normal.y * depth, z: normal.z * depth },
  };
}

// Sphere-box collision (approximate: sphere vs box as sphere at closest point).
export function collideSphereBox(sphere: SphereCollider, box: BoxCollider, posSphere: Vec3, posBox: Vec3): CollisionResult | null {
  const sphereCenter = { x: posSphere.x + sphere.offset.x, y: posSphere.y + sphere.offset.y, z: posSphere.z + sphere.offset.z };
  const boxCenter = { x: posBox.x + box.offset.x, y: posBox.y + box.offset.y, z: posBox.z + box.offset.z };

  // Find closest point on box to sphere center
  const closest = {
    x: Math.max(boxCenter.x - box.size.x, Math.min(sphereCenter.x, boxCenter.x + box.size.x)),
    y: Math.max(boxCenter.y - box.size.y, Math.min(sphereCenter.y, boxCenter.y + box.size.y)),
    z: Math.max(boxCenter.z - box.size.z, Math.min(sphereCenter.z, boxCenter.z + box.size.z)),
  };

  const dx = sphereCenter.x - closest.x;
  const dy = sphereCenter.y - closest.y;
  const dz = sphereCenter.z - closest.z;
  const dist = Math.hypot(dx, dy, dz);

  if (dist > sphere.size.x) return null;

  const normal = dist > 0
    ? { x: dx / dist, y: dy / dist, z: dz / dist }
    : { x: 0, y: 1, z: 0 }; // inside box
  const depth = sphere.size.x - dist;

  return {
    a: sphere.id, b: box.id,
    point: closest,
    normal,
    depth,
    impulse: { x: normal.x * depth, y: normal.y * depth, z: normal.z * depth },
  };
}

// Box-box collision (AABB overlap test).
export function collideBoxes(a: BoxCollider, b: BoxCollider, posA: Vec3, posB: Vec3): CollisionResult | null {
  const centerA = { x: posA.x + a.offset.x, y: posA.y + a.offset.y, z: posA.z + a.offset.z };
  const centerB = { x: posB.x + b.offset.x, y: posB.y + b.offset.y, z: posB.z + b.offset.z };

  const overlapX = (a.size.x + b.size.x) - Math.abs(centerA.x - centerB.x);
  const overlapY = (a.size.y + b.size.y) - Math.abs(centerA.y - centerB.y);
  const overlapZ = (a.size.z + b.size.z) - Math.abs(centerA.z - centerB.z);

  if (overlapX <= 0 || overlapY <= 0 || overlapZ <= 0) return null;

  // Minimum translation vector
  const minOverlap = Math.min(overlapX, overlapY, overlapZ);
  let normal: Vec3;
  if (minOverlap === overlapX) {
    normal = { x: centerA.x < centerB.x ? -1 : 1, y: 0, z: 0 };
  } else if (minOverlap === overlapY) {
    normal = { x: 0, y: centerA.y < centerB.y ? -1 : 1, z: 0 };
  } else {
    normal = { x: 0, y: 0, z: centerA.z < centerB.z ? -1 : 1 };
  }

  return {
    a: a.id, b: b.id,
    point: { x: (centerA.x + centerB.x) / 2, y: (centerA.y + centerB.y) / 2, z: (centerA.z + centerB.z) / 2 },
    normal,
    depth: minOverlap,
    impulse: { x: normal.x * minOverlap, y: normal.y * minOverlap, z: normal.z * minOverlap },
  };
}

// Broadphase: AABB overlap check for quick rejection.
export function aabbOverlap(a: BoxCollider, b: BoxCollider, posA: Vec3, posB: Vec3): boolean {
  const centerA = { x: posA.x + a.offset.x, y: posA.y + a.offset.y, z: posA.z + a.offset.z };
  const centerB = { x: posB.x + b.offset.x, y: posB.y + b.offset.y, z: posB.z + b.offset.z };
  return Math.abs(centerA.x - centerB.x) < a.size.x + b.size.x &&
         Math.abs(centerA.y - centerB.y) < a.size.y + b.size.y &&
         Math.abs(centerA.z - centerB.z) < a.size.z + b.size.z;
}

// Collision event types.
export type CollisionEventType = 'enter' | 'stay' | 'exit';

export interface CollisionEvent {
  type: CollisionEventType;
  a: string;
  b: string;
  result: CollisionResult;
}

// Collision event tracker: detect enter/stay/exit.
export class CollisionTracker {
  private active = new Set<string>(); // "a:b" pairs
  private events: CollisionEvent[] = [];

  update(collisions: CollisionResult[]) {
    this.events = [];
    const currentPairs = new Set<string>();

    for (const c of collisions) {
      const pair = [c.a, c.b].sort().join(':');
      currentPairs.add(pair);

      if (!this.active.has(pair)) {
        this.events.push({ type: 'enter', a: c.a, b: c.b, result: c });
        this.active.add(pair);
      } else {
        this.events.push({ type: 'stay', a: c.a, b: c.b, result: c });
      }
    }

    // Exit events
    for (const pair of this.active) {
      if (!currentPairs.has(pair)) {
        const [a, b] = pair.split(':');
        this.events.push({ type: 'exit', a, b, result: { a, b, point: vec3(), normal: vec3(), depth: 0, impulse: vec3() } });
      }
    }
    this.active = currentPairs;
  }

  getEvents(): CollisionEvent[] { return this.events; }
}

// Collision response: apply impulse to separate bodies.
export function resolveCollision(bodyA: { velocity: Vec3; inverseMass: number }, bodyB: { velocity: Vec3; inverseMass: number }, collision: CollisionResult): Vec3 {
  // Simplified impulse resolution
  const relVel = {
    x: bodyB.velocity.x - bodyA.velocity.x,
    y: bodyB.velocity.y - bodyA.velocity.y,
    z: bodyB.velocity.z - bodyA.velocity.z,
  };
  const velAlongNormal = relVel.x * collision.normal.x + relVel.y * collision.normal.y + relVel.z * collision.normal.z;

  if (velAlongNormal > 0) return vec3(); // separating

  const restitution = 0.5;
  const j = -(1 + restitution) * velAlongNormal;
  const totalInvMass = bodyA.inverseMass + bodyB.inverseMass;

  if (totalInvMass === 0) return vec3();

  const impulse = {
    x: (j * collision.normal.x) / totalInvMass,
    y: (j * collision.normal.y) / totalInvMass,
    z: (j * collision.normal.z) / totalInvMass,
  };

  bodyA.velocity.x -= impulse.x * bodyA.inverseMass;
  bodyA.velocity.y -= impulse.y * bodyA.inverseMass;
  bodyA.velocity.z -= impulse.z * bodyA.inverseMass;

  bodyB.velocity.x += impulse.x * bodyB.inverseMass;
  bodyB.velocity.y += impulse.y * bodyB.inverseMass;
  bodyB.velocity.z += impulse.z * bodyB.inverseMass;

  return impulse;
}
