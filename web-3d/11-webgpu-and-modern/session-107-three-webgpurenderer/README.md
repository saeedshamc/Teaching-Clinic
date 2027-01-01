# جلسهٔ ۱۰۷ — Three.js WebGPURenderer

## اهداف

- `THREE.WebGPURenderer` در Three.js r16x+.
- انتخاب backend (WebGPU vs WebGL2).
- TSL (Three.js Shading Language) — node-based shaders.
- Compute shaders در Three.js.
- مهاجرت از WebGLRenderer.

## پیش‌نیاز

جلسهٔ ۱۰۶ (webgpu-fundamentals)، جلسهٔ ۷۰ (shaders)

## مدت

۱٫۵ ساعت

## تئوری

### WebGPURenderer در Three.js

از Three.js r163+، `WebGPURenderer` renderer اصلی است. `WebGLRenderer` هنوز کار می‌کند ولی legacy محسوب می‌شود.

```ts
import * as THREE from 'three/webgpu';

const renderer = new THREE.WebGPURenderer({
  canvas,
  antialias: true,
  forceWebGL: false, // true → WebGL2 fallback
});
await renderer.init();
```

### Backend Selection

| Scenario | Backend |
|---|---|
| `navigator.gpu` موجود + `forceWebGL: false` | WebGPU |
| `navigator.gpu` موجود + `forceWebGL: true` | WebGL2 |
| `navigator.gpu` نیست | WebGL2 (auto-fallback) |
| `backend: 'webgpu'` explicit | WebGPU |

### TSL — Three.js Shading Language

به‌جای GLSL string، shader را به‌صورت **node graph** در JS/TS می‌سازید:

```ts
import { MeshStandardNodeMaterial, positionWorld, normalWorld, cameraPosition, normalize, dot, pow, mix, vec3 } from 'three/tsl';

const material = new MeshStandardNodeMaterial();
const fresnel = pow(1.0 - dot(normalWorld, normalize(cameraPosition.sub(positionWorld))), 3.0);
material.emissiveNode = mix(vec3(0), vec3(1, 0.5, 0), fresnel);
```

#### مزایای TSL

- **Type-safe**: خطاها در compile-time.
- **Reusable**: nodeها را combine کنید.
- **No string hacking**: `onBeforeCompile` نیست — graph واقعی.
- **Auto WebGPU/WebGL**: TSL به هر دو backend compile می‌شود.

#### TSL Node Types

| Category | Examples |
|---|---|
| Constants | `float()`, `vec2()`, `vec3()`, `vec4()`, `color()` |
| Math | `add`, `sub`, `mul`, `div`, `pow`, `sin`, `cos` |
| Vectors | `dot`, `cross`, `length`, `normalize`, `distance` |
| Inputs | `positionWorld`, `normalWorld`, `uv`, `time`, `cameraPosition` |
| Textures | `texture()`, `normalMap()` |
| Flow | `mix`, `step`, `smoothstep`, `clamp` |

### Compute Shaders در Three.js

```ts
import { Fn, instanceIndex, storage } from 'three/tsl';

const particleData = storage(new Float32Array(count * 4), 'vec4');

const computeParticle = Fn(() => {
  const i = instanceIndex;
  const pos = particleData.element(i).toVar();
  pos.y += 0.01; // simple update
});

computeParticle().compute(count); // dispatch
```

یا با WGSL مستقیم:

```ts
const computeShader = /* wgsl */ `
@group(0) @binding(0) var<storage, read_write> data: array<f32>;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  data[id.x] *= 2.0;
}
`;
```

### Migration از WebGLRenderer

| قدیمی | جدید |
|---|---|
| `new THREE.WebGLRenderer()` | `new THREE.WebGPURenderer()` |
| `ShaderMaterial` + GLSL | `NodeMaterial` + TSL |
| `onBeforeCompile` | TSL node graph |
| `WebGLRenderTarget` | `RenderTarget` (auto) |
| `sRGBEncoding` | `outputColorSpace = SRGBColorSpace` |

## کد مهم

```ts
// Full setup
const renderer = new THREE.WebGPURenderer({ antialias: true });
await renderer.init();
document.body.appendChild(renderer.domElement);

// TSL material
const mat = new THREE.MeshStandardNodeMaterial({ color: 0x888888 });
mat.positionNode = positionWorld.add(vec3(0, sin(time.mul(2)).mul(0.5), 0));

// Compute
const particles = storage(buffer, 'vec4');
Fn(() => { /* update logic */ })().compute(count);
```

## اشتباهات رایج

- ❌ Import از `'three'` به‌جای `'three/webgpu'` → WebGPURenderer پیدا نمی‌شود.
- ❌ فرض WebGPU همیشه هست → `forceWebGL: true` برای fallback.
- ❌ GLSL در TSL context → باید node graph بسازید.
- ❌ فراموش `await renderer.init()` → renderer آماده نیست.
- ❌ Compute بدون `storage` binding → data sync نمی‌شود.

## Design Notes

- TSL = shaders به‌عنوان code، نه string.
- Node graph = composable, testable, type-safe.
- WebGPURenderer = future-proof.
- Compute = unlimited parallelism روی GPU.

## جمع‌بندی

- WebGPURenderer = renderer اصلی Three.js جدید.
- TSL = node-based shader system.
- Compute shaders = GPU parallelism.
- Migration = straightforward با `three/webgpu`.
- Fallback = `forceWebGL` یا auto-detect.

## جلسهٔ بعد

جلسهٔ ۱۰۸ — TSL & Compute Shaders عمیق.

## لینک‌ها

- جلسهٔ ۱۰۶ — webgpu-fundamentals
- جلسهٔ ۷۰ — fresnel-dissolve-reveal
- جلسهٔ ۸۹ — r3f-custom-shaders
