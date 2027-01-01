# راه‌حل تمرین‌های جلسهٔ ۱۱۰

## ۱. Feature query

```ts
const stable = getFeaturesByMaturity('stable');
expect(stable.length).toBeGreaterThan(5);
```

## ۲. Browser check

```ts
expect(canUseWebGPU('Chrome')).toBe(true);
expect(canUseWebGPU('Samsung Internet')).toBe(false);
expect(canUseWebGPU('Firefox')).toBe(true); // 141+
```

## ۳. Migration checklist

```ts
// Priority for most projects:
const priority = [
  'Replace WebGLRenderer with WebGPURenderer',
  'Convert ShaderMaterial to TSL',
  'Update outputColorSpace',
];
```

## ۴. Timeline

Breaking changes:
- r152: sRGBEncoding removed → color management rework
- r154: Geometry removed → BufferGeometry only

Why: cleanup legacy APIs for WebGPU compatibility.

## ۵. Feature gate

```ts
const PRODUCTION_FEATURES = new Set(
  WEBGPU_MATURITY.filter(f => f.maturity === 'stable').map(f => f.name)
);

function useInProduction(name: string): boolean {
  return PRODUCTION_FEATURES.has(name);
}
```

## ۶. Browser matrix

```ts
// Already in BROWSER_SUPPORT — extend as needed
const matrix = BROWSER_SUPPORT.map(b => ({
  browser: b.browser,
  webgpu: b.webgpu,
  webgl2: b.webgl2,
}));
```

## ۷. Deprecation scanner

```ts
function scanForDeprecated(code: string): string[] {
  const deprecated = ['WebGLRenderer', 'ShaderMaterial', 'sRGBEncoding', 'Geometry('];
  return deprecated.filter(d => code.includes(d));
}
```

## ۸. Upgrade plan

```ts
// r160 → r172
const steps = [
  '1. Update three to latest',
  '2. Replace WebGLRenderer → WebGPURenderer',
  '3. Convert shaders to TSL',
  '4. Update color space API',
  '5. Test fallback (forceWebGL: true)',
  '6. Remove deprecated code',
];
```
