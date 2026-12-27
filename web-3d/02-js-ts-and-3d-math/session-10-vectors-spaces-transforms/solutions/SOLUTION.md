# راه‌حل تمرین‌های جلسهٔ ۱۰

## ۱. Vector distance

```ts
function dist(a: Vec3, b: Vec3): number {
  return Math.sqrt((a.x-b.x)**2 + (a.y-b.y)**2 + (a.z-b.z)**2);
}
```

## ۲. Reflection

```ts
function reflect(v: Vec3, n: Vec3): Vec3 {
  const d = v.dot(n);
  return new Vec3(v.x - 2*d*n.x, v.y - 2*d*n.y, v.z - 2*d*n.z);
}
```

## ۳. Rotation composition

```ts
const m1 = Mat4.rotY(Math.PI / 2);
const m2 = Mat4.rotY(Math.PI / 4);
const combined = m1.multiply(m2);
const direct = Mat4.rotY(Math.PI * 3 / 4);
// combined.transformPoint(p) ≈ direct.transformPoint(p)
```

## ۴. World→Local

```ts
function worldToLocal(node: SceneNode, worldPoint: Vec3): Vec3 {
  // For rotation+translation only (no scale), inverse = transpose rotation + negate translation
  const wm = node.worldMatrix();
  // Simplified: apply inverse translation then inverse rotation
  // Full impl needs matrix inverse — use Three.js Matrix4.invert() in real code
  return worldPoint; // placeholder
}
```

## ۵. Look-at matrix

```ts
function lookAt(eye: Vec3, target: Vec3, up: Vec3): Mat4 {
  const forward = Vec3.sub(target, eye).normalize();
  const right = forward.cross(up).normalize();
  const trueUp = right.cross(forward);

  // Columns are basis vectors
  const m = new Mat4();
  m.elements[0] = right.x; m.elements[1] = right.y; m.elements[2] = right.z;
  m.elements[4] = trueUp.x; m.elements[5] = trueUp.y; m.elements[6] = trueUp.z;
  m.elements[8] = -forward.x; m.elements[9] = -forward.y; m.elements[10] = -forward.z;
  // Translation: -dot(basis, eye)
  m.elements[12] = -right.dot(eye);
  m.elements[13] = -trueUp.dot(eye);
  m.elements[14] = forward.dot(eye);
  return m;
}
```

## ۶. Euler→Quaternion

```ts
// θ = rotation around Y
const half = theta / 2;
const q = { x: 0, y: Math.sin(half), z: 0, w: Math.cos(half) };
// Quaternion to matrix (Y only):
const m = new Mat4();
const s = Math.sin(theta), c = Math.cos(theta);
m.elements[0] = c; m.elements[2] = -s;
m.elements[8] = s; m.elements[10] = c;
return m;
```

## ۷. Matrix caching

```ts
class CachedSceneNode extends SceneNode {
  private _worldMatrix: Mat4 | null = null;
  private _dirty = true;

  set position(v: Vec3) { this._position = v; this._dirty = true; }
  get position() { return this._position; }
  private _position = new Vec3();

  worldMatrix(): Mat4 {
    if (this._dirty || !this._worldMatrix) {
      this._worldMatrix = super.worldMatrix();
      this._dirty = false;
    }
    return this._worldMatrix;
  }
}
```
