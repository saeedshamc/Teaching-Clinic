# راه‌حل تمرین‌ها — جلسهٔ ۴

## آسان

### ۱. angleTo

```ts
angleTo(other: Vec3): number {
  const dot = this.normalize().dot(other.normalize());
  return Math.acos(Math.max(-1, Math.min(1, dot))); // clamp for safety
}
```

### ۲. reflect

```ts
reflect(normal: Vec3): Vec3 {
  // r = d - 2(d·n)n
  const d = this.clone().normalize();
  const n = normal.clone().normalize();
  const dot = d.dot(n);
  return d.sub(n.scale(2 * dot));
}
```

### ۳. Blender entry

```ts
blender: {
  handedness: "right",
  x: "right", y: "forward", z: "up",
  up: new Vec3(0, 0, 1),
  forward: new Vec3(0, 1, 0),
}
```

## متوسط

### ۴. projectOnto

```ts
projectOnto(v: Vec3, onto: Vec3): Vec3 {
  const denom = onto.lengthSq();
  if (denom === 0) return Vec3.ZERO;
  const t = this.dot(onto) / denom;
  return onto.scale(t);
}
```

### ۵. slerp

```ts
slerp(v: Vec3, t: number): Vec3 {
  const a = this.normalize(), b = v.normalize();
  const dot = Math.max(-1, Math.min(1, a.dot(b)));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return a.clone();
  const so = Math.sin(omega);
  const k0 = Math.sin((1 - t) * omega) / so;
  const k1 = Math.sin(t * omega) / so;
  return a.scale(k0).add(b.scale(k1));
}
```

### ۶. lookAt

```ts
function lookAt(eye: Vec3, target: Vec3, up = Vec3.UP): Vec3 {
  const forward = target.sub(eye).normalize();
  const right = forward.cross(up).normalize();
  const trueUp = right.cross(forward);
  return trueUp; // up vector for camera
}
```

## سخت

### ۷. Basis class

```ts
class Basis {
  constructor(public right: Vec3, public up: Vec3, public forward: Vec3) {}
  static fromLookAt(eye: Vec3, target: Vec3, up = Vec3.UP): Basis {
    const f = target.sub(eye).normalize();
    const r = f.cross(up).normalize();
    const u = r.cross(f);
    return new Basis(r, u, f.neg()); // camera looks down -Z
  }
}
```

### ۸. Numerical stability

```ts
// clamp dot product to [-1, 1] before acos to avoid NaN
const safeDot = Math.max(-1, Math.min(1, this.normalize().dot(other.normalize())));
return Math.acos(safeDot);
```

### ۹. CoordinateTransformer

```ts
class CoordinateTransformer {
  static threeToUnity(v: Vec3): Vec3 {
    return new Vec3(v.x, v.y, -v.z); // negate Z for left-handed
  }
  static threeToBlender(v: Vec3): Vec3 {
    return new Vec3(v.x, -v.z, v.y); // Z-up conversion
  }
  static blenderToThree(v: Vec3): Vec3 {
    return new Vec3(v.x, v.z, -v.y);
  }
}
```
