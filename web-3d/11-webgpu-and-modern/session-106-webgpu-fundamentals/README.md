# جلسهٔ ۱۰۶ — WebGPU Fundamentals

## اهداف

- WebGPU چیست و چرا WebGL را جایگزین می‌کند.
- Feature detection با `navigator.gpu`.
- Adapter/Device request lifecycle.
- WGSL (WebGPU Shading Language) مقدماتی.
- تفاوت WebGPU vs WebGL.

## پیش‌نیاز

جلسهٔ ۸ (webgl-vs-webgpu-loop)

## مدت

۱٫۵ ساعت

## تئوری

### WebGPU چیست؟

WebGPU یک API گرافیکی/محاسباتی مدرن است که توسط مرورگرها (Chrome, Edge, Safari, Firefox) پشتیبانی می‌شود. برخلاف WebGL که روی OpenGL ES سوار است، WebGPU یک abstraction نزدیک به GPU است — شبیه Vulkan/Metal/DirectX 12.

### چرا مهم است؟

| قابلیت | WebGL2 | WebGPU |
|---|---|---|
| Compute shaders | ❌ | ✅ |
| Explicit memory | ❌ | ✅ |
| Pipeline objects | ❌ | ✅ |
| Multithreading | محدود | ✅ |
| Validation | driver-dependent | spec-defined |
| Performance ceiling | پایین‌تر | بالاتر |

### Feature Detection

```ts
// همیشه امن — اگر WebGPU نباشد false برمی‌گردد
const supported = 'gpu' in navigator;
if (supported) {
  const adapter = await navigator.gpu.requestAdapter();
  if (adapter) {
    const device = await adapter.requestDevice();
    // آماده!
  }
}
```

### Adapter vs Device

- **Adapter**: نمایش GPU فیزیکی — vendor, features, limits.
- **Device**: اتصال منطقی — pipeline بساز، shader کامپایل کن.

```
navigator.gpu
  └── requestAdapter() → GPUAdapter
        └── requestDevice() → GPUDevice
              └── createRenderPipeline() → GPURenderPipeline
```

### WGSL

WebGPU از GLSL استفاده نمی‌کند — از **WGSL** (WebGPU Shading Language):

```wgsl
@vertex
fn vs_main(@location(0) pos: vec3f) -> @builtin(position) vec4f {
  return vec4f(pos, 1.0);
}

@fragment
fn fs_main() -> @location(0) vec4f {
  return vec4f(1.0, 0.0, 0.0, 1.0); // red
}
```

ویژگی‌ها:
- Type-safe، صریح
- `@location`, `@group`, `@binding` برای resources
- `@compute` برای compute shaders
- بدون پیش‌پردازنده، بدون `#version`

### Compute Shaders

WebGPU compute shaders را **واقعی** می‌دهد — می‌توانید روی GPU داده پردازش کنید:

```wgsl
@group(0) @binding(0) var<storage, read_write> data: array<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  data[id.x] *= 2.0; // موازی روی هزاران thread
}
```

کاربردها: particle simulation، cloth، fluid، image processing، ML inference.

### Experimental Features

| Feature | Stage | Use case |
|---|---|---|
| subgroups | experimental | warp-level ops |
| mesh-shading | experimental | GPU-driven rendering |
| ray-tracing | experimental | RT |
| timestamp-query | stable | profiling |

## کد مهم

```ts
// Detect
const gpu = detectWebGPU();
if (!gpu.supported) { /* fallback به WebGL */ }

// Request adapter with preference
const adapter = await navigator.gpu.requestAdapter({
  powerPreference: 'high-performance'
});

// Check features
if (adapter.features.has('texture-compression-bc')) { /* use BC textures */ }

// Request device with required features
const device = await adapter.requestDevice({
  requiredFeatures: ['texture-compression-bc'],
  requiredLimits: { maxBufferSize: 256 * 1024 * 1024 }
});
```

## اشتباهات رایج

- ❌ فرض اینکه WebGPU همه‌جا هست → همیشه fallback داشته باشید.
- ❌ requestDevice بدون requiredFeatures → device ممکن است features کمتری داشته باشد.
- ❌ نادیده گرفتن device.lost → باید handle کنید.
- ❌ استفاده از GLSL در WebGPU → باید WGSL بنویسید.
- ❌ فراموش کردن limits → buffer/texture ممکن است بزرگ‌تر از حد باشد.

## Design Notes

- WebGPU = future of web graphics.
- ولی هنوز WebGL ubiquitous است → progressive enhancement.
- WGSL = readable, safe, modern.
- Compute shaders = game changer برای web.

## جمع‌بندی

- WebGPU = modern GPU API برای web.
- Feature detection = همیشه.
- Adapter → Device → Pipeline.
- WGSL ≠ GLSL.
- Compute shaders = قدرت واقعی.

## جلسهٔ بعد

جلسهٔ ۱۰۷ — Three.js WebGPURenderer.

## لینک‌ها

- جلسهٔ ۸ — webgl-vs-webgpu-loop
- جلسهٔ ۷۰ — fresnel-dissolve-reveal (shaders)
- جلسهٔ ۷۱ — custom-post-processing
