# جلسهٔ ۷۵ — TSL و WGSL Introduction

## اهداف

- TSL (Three.js Shading Language) — node-based shaders.
- WGSL (WebGPU Shading Language) — future of web graphics.
- Comparison: GLSL vs TSL vs WGSL.
- When to use each.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۷۴ (shader-debugging)

## مدت

۱٫۵ ساعت

## تئوری

### GLSL vs TSL vs WGSL

| Feature | GLSL | TSL | WGSL |
|---|---|---|---|
| Syntax | C-like, imperative | Node-based, functional | Rust-like, modern |
| Platform | WebGL | Three.js (WebGL/WebGPU) | WebGPU |
| Status | Mature | Experimental | Growing |
| Use Case | Production WebGL | Three.js projects | WebGPU compute |

### TSL Example

```ts
import { color, float, vec3, uv, time, sin, mix } from 'three/tsl';

const material = new THREE.MeshStandardNodeMaterial();
material.colorNode = mix(
  color(0xff0000),
  color(0x0000ff),
  sin(time.mul(2.0).add(uv().x.mul(10.0)))
);
```

### WGSL Example

```wgsl
@group(0) @binding(0) var<storage, read_write> particles: array<Particle>;

struct Particle {
  position: vec3<f32>,
  velocity: vec3<f32>,
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let index = id.x;
  var p = particles[index];
  p.position += p.velocity * 0.016;
  particles[index] = p;
}
```

### TSL Nodes

```ts
// Constants
TSL.float(value)
TSL.vec3(x, y, z)

// Math
TSL.sin(x), TSL.cos(x), TSL.pow(a, b)
TSL.mix(a, b, t), TSL.smoothstep(e0, e1, x)

// Vector ops
TSL.dot(a, b), TSL.normalize(v), TSL.length(v)

// Textures
TSL.texture(texture).sample(uv())

// Time
TSL.time
```

### GLSL → TSL Migration

| GLSL | TSL |
|---|---|
| `gl_FragColor = vec4(1.0)` | `material.colorNode = color(0xffffff)` |
| `uniform float time` | `time` (built-in) |
| `texture2D(map, uv)` | `texture(map).sample(uv())` |
| `varying vec2 vUv` | `uv()` node |

## کد مهم

```ts
// TSL material
const material = new THREE.MeshStandardNodeMaterial();
material.colorNode = mix(color(0xff0000), color(0x0000ff), uv().x);
material.roughnessNode = float(0.5);
material.metalnessNode = float(0.8);
```

## اشتباهات رایج

- ❌ Mixing GLSL and TSL — choose one.
- ❌ TSL experimental — API may change.
- ❌ WGSL requires WebGPU — not all browsers.
- ❌ Not checking browser support.

## Design Notes

- GLSL = proven, compatible.
- TSL = modern Three.js way, node-based.
- WGSL = future, WebGPU compute.
- TSL = easier for complex materials.
- WGSL = powerful for compute shaders.

## جمع‌بندی

- GLSL = WebGL standard.
- TSL = Three.js node-based (experimental).
- WGSL = WebGPU language (future).
- Choose based on project needs.
- TSL for Three.js, WGSL for WebGPU compute.

## جلسهٔ بعد

جلسهٔ ۷۶ — Shader Gallery Project (پایان فاز ۶).

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۶۷ — noise-functions
- جلسهٔ ۷۳ — gpgpu-particles
