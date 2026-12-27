/**
 * Quaternions and Euler angles for 3D rotation.
 * Quaternion avoids gimbal lock and enables smooth interpolation (slerp).
 */

export interface EulerAngles {
  x: number; // pitch (radians)
  y: number; // yaw
  z: number; // roll
  order?: "XYZ" | "YXZ" | "ZXY" | "ZYX" | "YZX" | "XZY";
}

export class Quaternion {
  constructor(
    public x = 0,
    public y = 0,
    public z = 0,
    public w = 1
  ) {}

  static identity(): Quaternion { return new Quaternion(0, 0, 0, 1); }

  /** Create from axis-angle. axis must be normalized. */
  static fromAxisAngle(axisX: number, axisY: number, axisZ: number, angle: number): Quaternion {
    const half = angle / 2;
    const s = Math.sin(half);
    return new Quaternion(axisX * s, axisY * s, axisZ * s, Math.cos(half));
  }

  /** Create from Euler angles (XYZ order: apply X, then Y, then Z). */
  static fromEuler(e: EulerAngles): Quaternion {
    const order = e.order ?? "XYZ";
    // For simplicity, we implement XYZ: q = qz * qy * qx
    const cx = Math.cos(e.x / 2), sx = Math.sin(e.x / 2);
    const cy = Math.cos(e.y / 2), sy = Math.sin(e.y / 2);
    const cz = Math.cos(e.z / 2), sz = Math.sin(e.z / 2);

    // qx * qy * qz (applied in order X→Y→Z means multiply in reverse for column vectors)
    // Using standard XYZ intrinsic: q = qx ⊗ qy ⊗ qz
    const qx = new Quaternion(sx, 0, 0, cx);
    const qy = new Quaternion(0, sy, 0, cy);
    const qz = new Quaternion(0, 0, sz, cz);

    switch (order) {
      case "XYZ": return qx.multiply(qy).multiply(qz);
      case "YXZ": return qy.multiply(qx).multiply(qz);
      case "ZXY": return qz.multiply(qx).multiply(qy);
      case "ZYX": return qz.multiply(qy).multiply(qx);
      case "YZX": return qy.multiply(qz).multiply(qx);
      case "XZY": return qx.multiply(qz).multiply(qy);
    }
  }

  /** Convert to Euler angles (XYZ order). */
  toEuler(): EulerAngles {
    // Simplified XYZ extraction
    const { x, y, z, w } = this;
    const sinrCosp = 2 * (w * x + y * z);
    const cosrCosp = 1 - 2 * (x * x + y * y);
    const pitch = Math.atan2(sinrCosp, cosrCosp);

    const sinp = 2 * (w * y - z * x);
    const yaw = Math.abs(sinp) >= 1 ? Math.sign(sinp) * Math.PI / 2 : Math.asin(sinp);

    const sinyCosp = 2 * (w * z + x * y);
    const cosyCosp = 1 - 2 * (y * y + z * z);
    const roll = Math.atan2(sinyCosp, cosyCosp);

    return { x: pitch, y: yaw, z: roll, order: "XYZ" };
  }

  multiply(other: Quaternion): Quaternion {
    const { x: ax, y: ay, z: az, w: aw } = this;
    const { x: bx, y: by, z: bz, w: bw } = other;
    return new Quaternion(
      aw * bx + ax * bw + ay * bz - az * by,
      aw * by - ax * bz + ay * bw + az * bx,
      aw * bz + ax * by - ay * bx + az * bw,
      aw * bw - ax * bx - ay * by - az * bz
    );
  }

  conjugate(): Quaternion {
    return new Quaternion(-this.x, -this.y, -this.z, this.w);
  }

  normalize(): Quaternion {
    const len = Math.sqrt(this.x ** 2 + this.y ** 2 + this.z ** 2 + this.w ** 2);
    if (len < 1e-12) return Quaternion.identity();
    return new Quaternion(this.x / len, this.y / len, this.z / len, this.w / len);
  }

  length(): number {
    return Math.sqrt(this.x ** 2 + this.y ** 2 + this.z ** 2 + this.w ** 2);
  }

  /** Rotate a vector by this quaternion. */
  rotateVector(vx: number, vy: number, vz: number): [number, number, number] {
    // q * v * q^-1 where v is pure quaternion (x,y,z,0)
    const q = this.normalize();
    const qv = new Quaternion(vx, vy, vz, 0);
    const result = q.multiply(qv).multiply(q.conjugate());
    return [result.x, result.y, result.z];
  }

  /** Spherical linear interpolation between two quaternions. */
  static slerp(a: Quaternion, b: Quaternion, t: number): Quaternion {
    let bx = b.x, by = b.y, bz = b.z, bw = b.w;

    // Dot product
    let cosHalf = a.x * bx + a.y * by + a.z * bz + a.w * bw;

    // If dot < 0, negate b to take shorter path
    if (cosHalf < 0) {
      cosHalf = -cosHalf;
      bx = -bx; by = -by; bz = -bz; bw = -bw;
    }

    // If very close, use lerp
    if (cosHalf > 0.9995) {
      return new Quaternion(
        a.x + t * (bx - a.x),
        a.y + t * (by - a.y),
        a.z + t * (bz - a.z),
        a.w + t * (bw - a.w)
      ).normalize();
    }

    const halfTheta = Math.acos(Math.min(1, cosHalf));
    const sinHalf = Math.sin(halfTheta);
    const ratioA = Math.sin((1 - t) * halfTheta) / sinHalf;
    const ratioB = Math.sin(t * halfTheta) / sinHalf;

    return new Quaternion(
      a.x * ratioA + bx * ratioB,
      a.y * ratioA + by * ratioB,
      a.z * ratioA + bz * ratioB,
      a.w * ratioA + bw * ratioB
    ).normalize();
  }

  /** Convert to rotation matrix (for WebGL/Three.js). */
  toMatrix(): number[] {
    const { x, y, z, w } = this.normalize();
    const x2 = x + x, y2 = y + y, z2 = z + z;
    const xx = x * x2, xy = x * y2, xz = x * z2;
    const yy = y * y2, yz = y * z2, zz = z * z2;
    const wx = w * x2, wy = w * y2, wz = w * z2;

    return [
      1 - (yy + zz), xy - wz, xz + wy, 0,
      xy + wz, 1 - (xx + zz), yz - wx, 0,
      xz - wy, yz + wx, 1 - (xx + yy), 0,
      0, 0, 0, 1,
    ];
  }
}

/** Gimbal lock explanation and detection. */
export function hasGimbalLock(euler: EulerAngles): boolean {
  // Gimbal lock occurs when pitch (x) is ±90°
  const pitch = Math.abs(euler.x);
  return Math.abs(pitch - Math.PI / 2) < 0.01;
}
