# راه‌حل تمرین‌های جلسهٔ ۷۵

## ۱. TSL node

```ts
import { color, mix, uv } from 'three/tsl';
const node = mix(color(0xff0000), color(0x0000ff), uv().x);
```

## ۲. WGSL

```wgsl
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  // Particle update logic
}
```

## ۳. TSL material

```ts
const material = new THREE.MeshStandardNodeMaterial();
material.colorNode = color(0x00ff00);
material.roughnessNode = float(0.5);
material.metalnessNode = float(0.8);
```

## ۴. GLSL → TSL

```glsl
// GLSL
uniform float time;
vec3 color = mix(vec3(1,0,0), vec3(0,0,1), sin(time));

// TSL
material.colorNode = mix(color(0xff0000), color(0x0000ff), sin(time));
```

## ۵. TSL animation

```ts
material.colorNode = mix(
  color(0xff0000),
  color(0x0000ff),
  sin(time.mul(2.0))
);
```

## ۶. WGSL compute

```wgsl
// See WGSL_BASICS.computeExample in src/tsl_wgsl.ts
```

## ۷. Hybrid

```ts
// Use GLSL for complex custom shaders
// Use TSL for standard materials
// Use WGSL for compute shaders
```

## 8. WebGPU

```ts
const hasWebGPU = 'gpu' in navigator;
if (hasWebGPU) {
  // Use WebGPU path
} else {
  // Fallback to WebGL
}
```
