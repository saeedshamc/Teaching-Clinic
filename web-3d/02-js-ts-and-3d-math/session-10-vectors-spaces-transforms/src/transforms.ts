/**
 * Vector math, coordinate spaces, and transforms for 3D.
 * Implements a minimal but correct subset of what Three.js does internally.
 */

export class Vec3 {
  constructor(public x = 0, public y = 0, public z = 0) {}

  static add(a: Vec3, b: Vec3): Vec3 { return new Vec3(a.x + b.x, a.y + b.y, a.z + b.z); }
  static sub(a: Vec3, b: Vec3): Vec3 { return new Vec3(a.x - b.x, a.y - b.y, a.z - b.z); }
  static scale(a: Vec3, s: number): Vec3 { return new Vec3(a.x * s, a.y * s, a.z * s); }
  static mul(a: Vec3, b: Vec3): Vec3 { return new Vec3(a.x * b.x, a.y * b.y, a.z * b.z); }

  dot(b: Vec3): number { return this.x * b.x + this.y * b.y + this.z * b.z; }

  cross(b: Vec3): Vec3 {
    return new Vec3(
      this.y * b.z - this.z * b.y,
      this.z * b.x - this.x * b.z,
      this.x * b.y - this.y * b.x
    );
  }

  length(): number { return Math.sqrt(this.dot(this)); }
  lengthSq(): number { return this.dot(this); }

  normalize(): Vec3 {
    const len = this.length();
    return len < 1e-12 ? new Vec3(0, 0, 0) : Vec3.scale(this, 1 / len);
  }

  distanceTo(b: Vec3): number { return Vec3.sub(this, b).length(); }

  lerp(b: Vec3, t: number): Vec3 {
    return new Vec3(
      this.x + (b.x - this.x) * t,
      this.y + (b.y - this.y) * t,
      this.z + (b.z - this.z) * t
    );
  }

  clone(): Vec3 { return new Vec3(this.x, this.y, this.z); }

  equals(b: Vec3, eps = 1e-6): boolean {
    return Math.abs(this.x - b.x) < eps && Math.abs(this.y - b.y) < eps && Math.abs(this.z - b.z) < eps;
  }

  toString(): string { return `(${this.x.toFixed(3)}, ${this.y.toFixed(3)}, ${this.z.toFixed(3)})`; }
}

/** Minimal 4x4 matrix for transforms (column-major like WebGL). */
export class Mat4 {
  /** 16 elements, column-major: m[col*4 + row] */
  constructor(public elements: Float32Array = new Float32Array(16)) {
    this.elements.set([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
  }

  static identity(): Mat4 { return new Mat4(); }

  static translation(x: number, y: number, z: number): Mat4 {
    const m = new Mat4();
    m.elements[12] = x; m.elements[13] = y; m.elements[14] = z;
    return m;
  }

  static scale(sx: number, sy: number, sz: number): Mat4 {
    const m = new Mat4();
    m.elements[0] = sx; m.elements[5] = sy; m.elements[10] = sz;
    return m;
  }

  /** Rotation around Y axis (radians). */
  static rotY(rad: number): Mat4 {
    const m = new Mat4();
    const c = Math.cos(rad), s = Math.sin(rad);
    m.elements[0] = c; m.elements[2] = -s;
    m.elements[8] = s; m.elements[10] = c;
    return m;
  }

  /** Multiply: this * other (apply other's transform first). */
  multiply(other: Mat4): Mat4 {
    const a = this.elements, b = other.elements;
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] +
          a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
    const m = new Mat4();
    m.elements.set(out);
    return m;
  }

  /** Transform a point (w=1). */
  transformPoint(p: Vec3): Vec3 {
    const e = this.elements;
    return new Vec3(
      e[0] * p.x + e[4] * p.y + e[8] * p.z + e[12],
      e[1] * p.x + e[5] * p.y + e[9] * p.z + e[13],
      e[2] * p.x + e[6] * p.y + e[10] * p.z + e[14]
    );
  }
}

/** Object in a scene graph with local transform and parent. */
export class SceneNode {
  position = new Vec3();
  scale = new Vec3(1, 1, 1);
  rotationY = 0; // simplified: Y rotation only
  parent: SceneNode | null = null;
  children: SceneNode[] = [];

  addChild(child: SceneNode): void {
    child.parent = this;
    this.children.push(child);
  }

  /** Local transform matrix: T * R * S */
  localMatrix(): Mat4 {
    return Mat4.translation(this.position.x, this.position.y, this.position.z)
      .multiply(Mat4.rotY(this.rotationY))
      .multiply(Mat4.scale(this.scale.x, this.scale.y, this.scale.z));
  }

  /** World matrix: parent's world * local */
  worldMatrix(): Mat4 {
    const local = this.localMatrix();
    if (!this.parent) return local;
    return this.parent.worldMatrix().multiply(local);
  }

  /** Transform a local point to world space. */
  localToWorld(p: Vec3): Vec3 {
    return this.worldMatrix().transformPoint(p);
  }
}

/** Coordinate space helpers. */
export const SPACES = {
  LOCAL: "local",      // relative to object
  WORLD: "world",      // scene root
  VIEW: "view",        // camera space
  CLIP: "clip",        // after projection
  SCREEN: "screen",    // pixels
} as const;
export type Space = typeof SPACES[keyof typeof SPACES];

/** Convert world direction to screen-space direction (simplified). */
export function worldToScreenDirection(dir: Vec3, cameraMatrix: Mat4): Vec3 {
  // In real code you'd use view matrix inverse; simplified here
  return cameraMatrix.transformPoint(dir).normalize();
}
