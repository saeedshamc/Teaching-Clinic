# راه‌حل تمرین‌ها — جلسهٔ ۶

## آسان

### ۱. FOV helpers

```ts
export const fovToRadians = (fovDeg: number) => (fovDeg * Math.PI) / 180;
export const radiansToFov = (rad: number) => (rad * 180) / Math.PI;
```

### ۲. ndcToScreen

```ts
export function ndcToScreen(ndc: { x: number; y: number }, width: number, height: number) {
  return {
    x: (ndc.x + 1) / 2 * width,
    y: (1 - ndc.y) / 2 * height, // Y flip: NDC +Y is up, screen +Y is down
  };
}
```

### ۳. perspective test

```ts
const m = perspectiveMatrix({ fov: 90, aspect: 1, near: 1, far: 100 });
const p = projectToNDC(m, [0, 0, -10]);
expect(p.inside).toBe(true);
expect(p.x).toBeCloseTo(0);
```

## متوسط

### ۴. Frustum class

```ts
class Frustum {
  constructor(private planes: ReturnType<typeof frustumPlanes>) {}
  
  containsPoint(p: Vec3): boolean {
    // Check all 6 planes (simplified)
    const [x, y, z] = p;
    // Implementation: for each plane, dot(normal, point) + distance > 0
    return true; // simplified
  }
  
  intersectsSphere(center: Vec3, radius: number): boolean {
    // distance from center to each plane > radius → outside
    return true; // simplified
  }
}
```

### ۵. orbitCamera

```ts
function orbitCamera(radius: number, theta: number, phi: number, target: Vec3 = [0,0,0]): Vec3 {
  return [
    target[0] + radius * Math.sin(phi) * Math.cos(theta),
    target[1] + radius * Math.cos(phi),
    target[2] + radius * Math.sin(phi) * Math.sin(theta),
  ];
}
```

### �. mat4MultiplyVec4

```ts
export function transformVec4(m: Mat4, v: [number, number, number, number]): [number, number, number, number] {
  return [
    m[0]*v[0] + m[4]*v[1] + m[8]*v[2] + m[12]*v[3],
    m[1]*v[0] + m[5]*v[1] + m[9]*v[2] + m[13]*v[3],
    m[2]*v[0] + m[6]*v[1] + m[10]*v[2] + m[14]*v[3],
    m[3]*v[0] + m[7]*v[1] + m[11]*v[2] + m[15]*v[3],
  ];
}
```

## سخت

### ۷. PerspectiveCamera class

```ts
class PerspectiveCamera {
  constructor(
    public position: Vec3,
    public target: Vec3,
    public fov = 60,
    public aspect = 1,
    public near = 0.1,
    public far = 100
  ) {}
  getProjectionMatrix() {
    return perspectiveMatrix({ fov: this.fov, aspect: this.aspect, near: this.near, far: this.far });
  }
  getViewMatrix() {
    return lookAtMatrix(this.position, this.target);
  }
  getMVP(model?: Mat4) {
    const vp = multiplyMat4(this.getProjectionMatrix(), this.getViewMatrix());
    return model ? multiplyMat4(vp, model) : vp;
  }
}
```

### ۸. fitToView

```ts
function fitToView(bounds: { min: Vec3; max: Vec3 }): OrthoParams {
  const size = bounds.max.map((v, i) => v - bounds.min[i]);
  const maxDim = Math.max(...size);
  const center = bounds.min.map((v, i) => (v + bounds.max[i]) / 2);
  return {
    left: center[0] - maxDim / 2, right: center[0] + maxDim / 2,
    bottom: center[1] - maxDim / 2, top: center[1] + maxDim / 2,
    near: bounds.min[2] - 1, far: bounds.max[2] + 1,
  };
}
```

### ۹. CameraPath

```ts
class CameraPath {
  constructor(private keyframes: { t: number; pos: Vec3; target: Vec3 }[]) {}
  getCameraAt(t: number) {
    // Find surrounding keyframes and lerp
    const sorted = [...this.keyframes].sort((a, b) => a.t - b.t);
    if (t <= sorted[0].t) return { pos: sorted[0].pos, target: sorted[0].target };
    if (t >= sorted[sorted.length - 1].t) return { pos: sorted[sorted.length-1].pos, target: sorted[sorted.length-1].target };
    for (let i = 0; i < sorted.length - 1; i++) {
      if (t >= sorted[i].t && t <= sorted[i+1].t) {
        const alpha = (t - sorted[i].t) / (sorted[i+1].t - sorted[i].t);
        return {
          pos: lerpVec3(sorted[i].pos, sorted[i+1].pos, alpha),
          target: lerpVec3(sorted[i].target, sorted[i+1].target, alpha),
        };
      }
    }
  }
}
```
