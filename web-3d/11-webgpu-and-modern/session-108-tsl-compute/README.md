# جلسهٔ ۱۰۸ — TSL & Compute Shaders

## اهداف

- TSL node graph عمیق — ساخت، eval، composability.
- Compute shaders و dispatch.
- شبیه‌سازی particle update روی GPU.
- تفاوت vertex/fragment/compute pipeline.

## پیش‌نیاز

جلسهٔ ۱۰۷ (three-webgpurenderer)

## مدت

۱٫۵ ساعت

## تئوری

### TSL Node Graph

TSL (Three.js Shading Language) به شما اجازه می‌دهد shader را به‌صورت **graph** بسازید:

```ts
import { positionWorld, normalWorld, cameraPosition, normalize, dot, pow, mix, vec3, time } from 'three/tsl';

// Fresnel glow
const N = normalWorld;
const V = normalize(cameraPosition.sub(positionWorld));
const fresnel = pow(1.0 - dot(N, V), 3.0);
const color = mix(vec3(0.1), vec3(1.0, 0.8, 0.2), fresnel);
```

#### Node Categories

| Type | Examples | Output |
|---|---|---|
| Constants | `float()`, `vec3()`, `color()` | literal |
| Inputs | `positionWorld`, `normalWorld`, `uv`, `time` | varying/uniform |
| Math | `add`, `mul`, `pow`, `sin`, `dot` | computed |
| Flow | `mix`, `clamp`, `smoothstep`, `step` | conditional |
| Texture | `texture()`, `normalMap()` | sampled |

#### Eval Order

TSL graphs به‌صورت **lazy** eval می‌شوند — فقط nodeهایی که output لازم دارند محاسبه می‌شوند. این برای performance مهم است.

### Compute Shaders

Compute shaders **نه vertex نه fragment** — فقط داده پردازش می‌کنند:

```wgsl
@group(0) @binding(0) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(1) var<uniform> params: Params;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i < arrayLength(&particles)) {
    particles[i].position += particles[i].velocity * params.dt;
  }
}
```

#### Workgroups

- `@workgroup_size(64)` = 64 thread per workgroup.
- `global_invocation_id` = global thread id.
- `arrayLength(&particles)` = total elements.

#### Dispatch

```ts
// Three.js TSL
const compute = Fn(() => { /* logic */ });
compute().compute(count); // dispatch count threads
```

### CPU vs GPU Compute

| Aspect | CPU | GPU Compute |
|---|---|---|
| Parallelism | چند core | هزاران thread |
| Memory | RAM | GPU VRAM |
| Latency | پایین برای little data | بالاتر برای small data |
| Best for | logic, branching | uniform data processing |

### Particle Update Example

```wgsl
struct Particle {
  position: vec3f,
  velocity: vec3f,
  life: f32,
};

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  var p = particles[id.x];
  p.velocity.y -= gravity * dt;
  p.position += p.velocity * dt;
  if (p.position.y < floorY) { p.position.y = floorY; p.velocity.y *= -bounce; }
  p.life -= dt;
  particles[id.x] = p;
}
```

## کد مهم

```ts
// TSL graph → evaluated on GPU
const displaced = positionWorld.add(
  vec3(0, sin(time.mul(2).add(uv.x.mul(10))).mul(0.5), 0)
);
material.positionNode = displaced;

// Compute dispatch
const particles = storage(new Float32Array(count * 4), 'vec4');
const updateParticles = Fn(() => {
  const i = instanceIndex;
  const p = particles.element(i).toVar();
  p.y += 0.01;
});
updateParticles().compute(count);
```

## اشتباهات رایج

- ❌ TSL graph too complex → compile time طولانی.
- ❌ Compute بدون bounds check → out-of-bounds access.
- ❌ Storage buffer بدون `read_write` → read-only.
- ❌ Workgroup size خیلی بزرگ → register pressure.
- ❌ CPU-GPU sync در هر frame → bottleneck.

## Design Notes

- TSL = shader as code، نه string.
- Node graph = composable، testable.
- Compute = unlimited parallelism.
- Workgroup size = balance between occupancy و registers.
- `storage` buffers = persistent GPU memory.

## جمع‌بندی

- TSL = node-based shader system برای Three.js.
- Compute shaders = GPU parallelism برای simulation.
- Node graph = lazy evaluation.
- Workgroups = thread organization.
- Storage buffers = GPU data persistence.

## جلسهٔ بعد

جلسهٔ ۱۰۹ — Feature Detection & Graceful Fallback.

## لینک‌ها

- جلسهٔ ۱۰۷ — three-webgpurenderer
- جلسهٔ ۱۰۶ — webgpu-fundamentals
- جلسهٔ ۹۶ — springs (fake physics)
