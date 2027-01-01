# راه‌حل تمرین‌های جلسهٔ ۱۰۶

## ۱. Feature detection

```ts
expect(detectWebGPU({}).supported).toBe(false);
expect(detectWebGPU({ navigator: { gpu: {} } }).supported).toBe(true);
```

## ۲. Feature list

```ts
const stable = WEBGPU_FEATURES.filter(f => f.stage === 'stable');
const experimental = WEBGPU_FEATURES.filter(f => f.stage === 'experimental');
console.log(`Stable: ${stable.length}, Experimental: ${experimental.length}`);
```

## ۳. Adapter request

```ts
const mgr = new GPUAdapterManager();
const adapter = await mgr.requestAdapter();
expect(adapter).not.toBeNull();
expect(mgr.state).toBe('ready');
```

## ۴. Device with limits

```ts
const device = new GPUDeviceManager();
const d = await device.requestDevice(adapter, [], { maxBufferSize: 512 * 1024 * 1024 });
// اگر adapter limit < 512MB → null
```

## ۵. WGSL validator

```ts
function validateWGSL(src: string): { valid: boolean; issues: string[] } {
  const issues = [];
  if (!src.includes('@vertex')) issues.push('missing @vertex');
  if (!src.includes('@fragment')) issues.push('missing @fragment');
  if (src.includes('gl_')) issues.push('GLSL syntax in WGSL');
  return { valid: issues.length === 0, issues };
}
```

## ۶. Fallback logic

```ts
async function initRenderer(canvas: HTMLCanvasElement) {
  const gpu = detectWebGPU();
  if (gpu.supported) {
    const adapter = await navigator.gpu.requestAdapter();
    if (adapter) return initWebGPU(canvas, adapter);
  }
  return initWebGL(canvas); // fallback
}
```

## ۷. Compare APIs

```wgsl
// WebGPU WGSL
@vertex fn vs(@location(0) p: vec3f) -> @builtin(position) vec4f {
  return vec4f(p, 1.0);
}
@fragment fn fs() -> @location(0) vec4f {
  return vec4f(1.0, 0.0, 0.0, 1.0);
}
```

```glsl
// WebGL GLSL
#version 300 es
in vec3 position;
void main() { gl_Position = vec4(position, 1.0); }
```

## ۸. Experimental gate

```ts
const config = { enableRayTracing: false }; // feature flag
async function initDevice(adapter: GPUAdapter) {
  const features = [];
  if (config.enableRayTracing && adapter.features.has('ray-tracing')) {
    features.push('ray-tracing');
  }
  return adapter.requestDevice({ requiredFeatures: features });
}
```
