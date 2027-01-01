// Constraints & joints — distance, hinge, spring, fixed. Constraint solver (sequential impulses style).

export interface Vec3 { x: number; y: number; z: number }
export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const add = (a: Vec3, b: Vec3): Vec3 => vec3(a.x + b.x, a.y + b.y, a.z + b.z);
export const sub = (a: Vec3, b: Vec3): Vec3 => vec3(a.x - b.x, a.y - b.y, a.z - b.z);
export const scale = (v: Vec3, s: number): Vec3 => vec3(v.x * s, v.y * s, v.z * s);
export const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const length = (v: Vec3): number => Math.hypot(v.x, v.y, v.z);
export const normalize = (v: Vec3): Vec3 => {
  const l = length(v);
  return l > 0 ? scale(v, 1 / l) : vec3();
};
export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

// Minimal body interface — works with session-101 RigidBody shape.
export interface JointBody {
  id: string;
  position: Vec3;
  velocity: Vec3;
  inverseMass: number;
  isStatic?: boolean;
}

export interface Joint {
  id: string;
  bodyA: JointBody;
  bodyB: JointBody;
  enabled: boolean;
}

// --- Distance joint: keeps two anchor points at fixed distance ---

export interface DistanceJoint extends Joint {
  type: 'distance';
  anchorA: Vec3; // local offset on bodyA
  anchorB: Vec3;
  restLength: number;
  stiffness: number; // 0..1 — 1 = rigid
  damping: number;
}

export function createDistanceJoint(
  id: string, a: JointBody, b: JointBody,
  anchorA = vec3(), anchorB = vec3(),
  restLength?: number, stiffness = 0.9, damping = 0.1,
): DistanceJoint {
  const wa = add(a.position, anchorA);
  const wb = add(b.position, anchorB);
  return {
    id, type: 'distance', bodyA: a, bodyB: b, enabled: true,
    anchorA, anchorB,
    restLength: restLength ?? length(sub(wb, wa)),
    stiffness, damping,
  };
}

// Solve one distance constraint iteration (position + velocity level).
export function solveDistanceJoint(j: DistanceJoint) {
  if (!j.enabled) return;
  const wa = add(j.bodyA.position, j.anchorA);
  const wb = add(j.bodyB.position, j.anchorB);
  const delta = sub(wb, wa);
  const dist = length(delta);
  if (dist < 1e-6) return;

  const n = scale(delta, 1 / dist);
  const error = dist - j.restLength;

  // Position correction (Baumgarte-style, scaled by stiffness)
  const totalInv = j.bodyA.inverseMass + j.bodyB.inverseMass;
  if (totalInv === 0) return;

  // Move A toward B and B toward A along n to close the gap.
  const corr = scale(n, (error / totalInv) * j.stiffness);
  if (!j.bodyA.isStatic) j.bodyA.position = add(j.bodyA.position, scale(corr, j.bodyA.inverseMass));
  if (!j.bodyB.isStatic) j.bodyB.position = sub(j.bodyB.position, scale(corr, j.bodyB.inverseMass));

  // Velocity correction (damping along the joint axis)
  const relVel = sub(j.bodyB.velocity, j.bodyA.velocity);
  const velAlong = dot(relVel, n);
  if (Math.abs(velAlong) > 1e-6) {
    const impulse = scale(n, -velAlong * j.damping / totalInv);
    if (!j.bodyA.isStatic) j.bodyA.velocity = sub(j.bodyA.velocity, scale(impulse, j.bodyA.inverseMass));
    if (!j.bodyB.isStatic) j.bodyB.velocity = add(j.bodyB.velocity, scale(impulse, j.bodyB.inverseMass));
  }
}

// --- Hinge joint: keeps anchor points coincident, allows rotation ---

export interface HingeJoint extends Joint {
  type: 'hinge';
  anchor: Vec3;      // world-space pivot
  axis: Vec3;        // rotation axis (normalized)
  angle: number;     // current accumulated angle (radians)
  minAngle: number;  // limits
  maxAngle: number;
}

export function createHingeJoint(
  id: string, a: JointBody, b: JointBody,
  anchor = vec3(), axis = vec3(0, 1, 0),
  minAngle = -Infinity, maxAngle = Infinity,
): HingeJoint {
  return {
    id, type: 'hinge', bodyA: a, bodyB: b, enabled: true,
    anchor, axis: normalize(axis), angle: 0, minAngle, maxAngle,
  };
}

// Hinge keeps the two bodies' anchor points together (point-to-point).
export function solveHingeJoint(j: HingeJoint) {
  if (!j.enabled) return;
  // Treat as stiff distance joint with restLength 0 at the pivot
  const wa = j.bodyA.isStatic ? j.anchor : sub(j.bodyA.position, j.anchor);
  const wb = j.bodyB.isStatic ? j.anchor : sub(j.bodyB.position, j.anchor);
  const totalInv = j.bodyA.inverseMass + j.bodyB.inverseMass;
  if (totalInv === 0) return;

  // Pull each body so its anchor coincides with pivot
  if (!j.bodyA.isStatic) {
    const err = sub(j.bodyA.position, j.anchor);
    j.bodyA.position = sub(j.bodyA.position, scale(err, 0.5 * j.bodyA.inverseMass / totalInv * 2));
  }
  if (!j.bodyB.isStatic) {
    const err = sub(j.bodyB.position, j.anchor);
    j.bodyB.position = sub(j.bodyB.position, scale(err, 0.5 * j.bodyB.inverseMass / totalInv * 2));
  }
  void wa; void wb;
}

// --- Spring joint: force-based, F = -kx - cv ---

export interface SpringJoint extends Joint {
  type: 'spring';
  anchorA: Vec3;
  anchorB: Vec3;
  restLength: number;
  stiffness: number;  // spring constant k
  damping: number;    // damping coefficient c
}

export function createSpringJoint(
  id: string, a: JointBody, b: JointBody,
  anchorA = vec3(), anchorB = vec3(),
  restLength?: number, stiffness = 50, damping = 5,
): SpringJoint {
  const wa = add(a.position, anchorA);
  const wb = add(b.position, anchorB);
  return {
    id, type: 'spring', bodyA: a, bodyB: b, enabled: true,
    anchorA, anchorB,
    restLength: restLength ?? length(sub(wb, wa)),
    stiffness, damping,
  };
}

// Apply spring forces to velocities (call before integration).
export function applySpringJoint(j: SpringJoint, dt: number) {
  if (!j.enabled) return;
  const wa = add(j.bodyA.position, j.anchorA);
  const wb = add(j.bodyB.position, j.anchorB);
  const delta = sub(wb, wa);
  const dist = length(delta);
  if (dist < 1e-6) return;

  const n = scale(delta, 1 / dist);
  const extension = dist - j.restLength;

  // Relative velocity along spring axis
  const relVel = sub(j.bodyB.velocity, j.bodyA.velocity);
  const velAlong = dot(relVel, n);

  // F = -kx - cv  (force on B along +n when stretched)
  const forceMag = -j.stiffness * extension - j.damping * velAlong;
  const force = scale(n, forceMag);

  if (!j.bodyA.isStatic) {
    j.bodyA.velocity = sub(j.bodyA.velocity, scale(force, dt * j.bodyA.inverseMass));
  }
  if (!j.bodyB.isStatic) {
    j.bodyB.velocity = add(j.bodyB.velocity, scale(force, dt * j.bodyB.inverseMass));
  }
}

// --- Fixed joint: weld two bodies together ---

export interface FixedJoint extends Joint {
  type: 'fixed';
  localOffsetA: Vec3; // bodyB anchor in bodyA space (simplified: world offset)
  localOffsetB: Vec3;
}

export function createFixedJoint(
  id: string, a: JointBody, b: JointBody,
  offsetA = vec3(), offsetB = vec3(),
): FixedJoint {
  return {
    id, type: 'fixed', bodyA: a, bodyB: b, enabled: true,
    localOffsetA: offsetA, localOffsetB: offsetB,
  };
}

export function solveFixedJoint(j: FixedJoint) {
  if (!j.enabled) return;
  // Keep world positions of both anchors coincident — like hinge with restLength 0
  const anchorA = add(j.bodyA.position, j.localOffsetA);
  const anchorB = add(j.bodyB.position, j.localOffsetB);
  const err = sub(anchorB, anchorA);
  const totalInv = j.bodyA.inverseMass + j.bodyB.inverseMass;
  if (totalInv === 0 || length(err) < 1e-6) return;

  const corr = scale(err, 0.5 / totalInv);
  if (!j.bodyA.isStatic) j.bodyA.position = add(j.bodyA.position, scale(corr, j.bodyA.inverseMass));
  if (!j.bodyB.isStatic) j.bodyB.position = sub(j.bodyB.position, scale(corr, j.bodyB.inverseMass));

  // Match velocities at anchor
  const relVel = sub(j.bodyB.velocity, j.bodyA.velocity);
  const velCorr = scale(relVel, 0.5 / totalInv);
  if (!j.bodyA.isStatic) j.bodyA.velocity = add(j.bodyA.velocity, scale(velCorr, j.bodyA.inverseMass));
  if (!j.bodyB.isStatic) j.bodyB.velocity = sub(j.bodyB.velocity, scale(velCorr, j.bodyB.inverseMass));
}

// --- Solver: run all joints, several iterations ---

export type AnyJoint = DistanceJoint | HingeJoint | SpringJoint | FixedJoint;

export class JointSolver {
  joints: AnyJoint[] = [];
  iterations = 4;

  add(joint: AnyJoint) { this.joints.push(joint); return joint; }
  remove(id: string) { this.joints = this.joints.filter(j => j.id !== id); }

  // Position-level solve (call after integration).
  solvePositions() {
    for (let iter = 0; iter < this.iterations; iter++) {
      for (const j of this.joints) {
        switch (j.type) {
          case 'distance': solveDistanceJoint(j); break;
          case 'hinge': solveHingeJoint(j); break;
          case 'fixed': solveFixedJoint(j); break;
          case 'spring': break; // force-based, handled in applyForces
        }
      }
    }
  }

  // Force-level solve (call before integration).
  applyForces(dt: number) {
    for (const j of this.joints) {
      if (j.type === 'spring') applySpringJoint(j, dt);
    }
  }
}
