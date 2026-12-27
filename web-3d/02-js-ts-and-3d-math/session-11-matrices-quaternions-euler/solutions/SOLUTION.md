# راه‌حل تمرین‌های جلسهٔ ۱۱

## ۱. Quaternion length test

```ts
const q1 = Quaternion.fromAxisAngle(0, 1, 0, Math.PI / 3);
const q2 = Quaternion.fromAxisAngle(1, 0, 0, Math.PI / 4);
const product = q1.multiply(q2).normalize();
expect(product.length()).toBeCloseTo(1);
```

## ۲. Inverse rotation

```ts
function invertRotation(vx: number, vy: number, vz: number, q: Quaternion) {
  const inv = q.conjugate();
  return inv.rotateVector(vx, vy, vz);
}
```

## ۳. Euler order difference

```ts
// XYZ: rotate X first, then Y, then Z (intrinsic)
// ZYX: rotate Z first, then Y, then X
// Different results because rotations don't commute!
const e = { x: 0.5, y: 0.3, z: 0.2 };
const qXYZ = Quaternion.fromEuler({ ...e, order: "XYZ" });
const qZYX = Quaternion.fromEuler({ ...e, order: "ZYX" });
// They produce different matrices
```

## ۴. Quaternion from matrix

```ts
function fromMatrix(m: number[]): Quaternion {
  const trace = m[0] + m[5] + m[10];
  let w, x, y, z;
  if (trace > 0) {
    const s = Math.sqrt(trace + 1) * 2;
    w = 0.25 * s;
    x = (m[9] - m[6]) / s;
    y = (m[2] - m[8]) / s;
    z = (m[4] - m[1]) / s;
  } else if (m[0] > m[5] && m[0] > m[10]) {
    const s = Math.sqrt(1 + m[0] - m[5] - m[10]) * 2;
    w = (m[9] - m[6]) / s;
    x = 0.25 * s;
    y = (m[1] + m[4]) / s;
    z = (m[2] + m[8]) / s;
  }
  // ... other cases
  return new Quaternion(x, y, z, w).normalize();
}
```

## ۵. Nlerp

```ts
function nlerp(a: Quaternion, b: Quaternion, t: number): Quaternion {
  return new Quaternion(
    a.x + t * (b.x - a.x),
    a.y + t * (b.y - a.y),
    a.z + t * (b.z - a.z),
    a.w + t * (b.w - a.w)
  ).normalize();
}
// Good enough for small angles (<30°). For large rotations, use slerp.
```

## ۶. Safe euler conversion

```ts
function safeToEuler(q: Quaternion): EulerAngles {
  // Check if we're near gimbal lock before extracting
  const e = q.toEuler();
  if (hasGimbalLock(e)) {
    // Lock yaw to 0 and recompute — loses one DOF but stable
    return { x: e.x, y: 0, z: e.z + e.y };
  }
  return e;
}
```

## ۷. Quaternion squad (simplified)

```ts
function squad(a: Quaternion, b: Quaternion, c: Quaternion, d: Quaternion, t: number): Quaternion {
  // Inner control points
  const p0 = Quaternion.slerp(a, d, t);
  const p1 = Quaternion.slerp(b, c, t);
  return Quaternion.slerp(p0, p1, t);
}
// For real squad, need to compute inner control points first
```
