/**
 * Minimal 3D vector math for the foundations module.
 * Implements the concepts from the lesson without depending on Three.js,
 * so it runs in Node/Vitest and teaches the underlying math.
 */

export class Vec3 {
  constructor(
    public x: number = 0,
    public y: number = 0,
    public z: number = 0
  ) {}

  static get ZERO() { return new Vec3(0, 0, 0); }
  static get ONE() { return new Vec3(1, 1, 1); }
  static get UP() { return new Vec3(0, 1, 0); }
  static get RIGHT() { return new Vec3(1, 0, 0); }
  static get FORWARD() { return new Vec3(0, 0, -1); } // Three.js convention: -Z is forward

  clone(): Vec3 { return new Vec3(this.x, this.y, this.z); }

  set(x: number, y: number, z: number): this {
    this.x = x; this.y = y; this.z = z;
    return this;
  }

  copy(v: Vec3): this { return this.set(v.x, v.y, v.z); }

  add(v: Vec3): Vec3 { return new Vec3(this.x + v.x, this.y + v.y, this.z + v.z); }
  sub(v: Vec3): Vec3 { return new Vec3(this.x - v.x, this.y - v.y, this.z - v.z); }
  scale(s: number): Vec3 { return new Vec3(this.x * s, this.y * s, this.z * s); }
  neg(): Vec3 { return this.scale(-1); }

  dot(v: Vec3): number { return this.x * v.x + this.y * v.y + this.z * v.z; }

  cross(v: Vec3): Vec3 {
    return new Vec3(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x
    );
  }

  length(): number { return Math.hypot(this.x, this.y, this.z); }
  lengthSq(): number { return this.x * this.x + this.y * this.y + this.z * this.z; }

  normalize(): Vec3 {
    const len = this.length();
    if (len === 0) return new Vec3(0, 0, 0);
    return this.scale(1 / len);
  }

  distanceTo(v: Vec3): number { return this.sub(v).length(); }

  lerp(v: Vec3, t: number): Vec3 {
    return new Vec3(
      this.x + (v.x - this.x) * t,
      this.y + (v.y - this.y) * t,
      this.z + (v.z - this.z) * t
    );
  }

  equals(v: Vec3, eps = 1e-6): boolean {
    return (
      Math.abs(this.x - v.x) < eps &&
      Math.abs(this.y - v.y) < eps &&
      Math.abs(this.z - v.z) < eps
    );
  }

  toString(): string { return `(${this.x.toFixed(2)}, ${this.y.toFixed(2)}, ${this.z.toFixed(2)})`; }
}

/** Convert degrees to radians. */
export const deg2rad = (d: number) => (d * Math.PI) / 180;
export const rad2deg = (r: number) => (r * 180) / Math.PI;

/**
 * Coordinate system helpers.
 * Three.js is right-handed: +X right, +Y up, +Z toward viewer.
 */
export const COORDINATE_SYSTEMS = {
  threejs: {
    handedness: "right",
    x: "right", y: "up", z: "toward viewer (-Z is forward)",
    up: Vec3.UP,
    forward: Vec3.FORWARD,
  },
  opengl: {
    handedness: "right",
    x: "right", y: "up", z: "toward viewer",
    up: Vec3.UP,
    forward: Vec3.FORWARD,
  },
  unity: {
    handedness: "left",
    x: "right", y: "up", z: "forward",
    up: Vec3.UP,
    forward: new Vec3(0, 0, 1),
  },
  unreal: {
    handedness: "left",
    x: "forward", y: "right", z: "up",
    up: Vec3.FORWARD, // Z-up in Unreal, but keep conceptual
    forward: Vec3.RIGHT,
  },
} as const;

/** Convert a vector between coordinate conventions (conceptual demo). */
export function convertHandedness(v: Vec3, fromLeft: boolean): Vec3 {
  // Left-handed → right-handed: negate Z (one common convention)
  return fromLeft ? new Vec3(v.x, v.y, -v.z) : v.clone();
}
