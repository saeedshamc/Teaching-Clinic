# جلسهٔ ۱۱۰ — Stable vs Experimental

## اهداف

- وضعیت فعلی WebGPU و TSL (stable vs experimental).
- Browser support matrix.
- Three.js version timeline و breaking changes.
- Migration checklist از WebGLRenderer.

## پیش‌نیاز

جلسهٔ ۱۰۶–۱۰۹ (همهٔ ماژول WebGPU)

## مدت

۱ ساعت

## تئوری

### وضعیت فعلی (Late 2025)

| Feature | Status | Notes |
|---|---|---|
| WebGPU API | ✅ Stable | Baseline 2025 |
| Three.js WebGPURenderer | ✅ Stable | Default r170+ |
| TSL | ✅ Stable | Node-based shaders |
| Compute shaders | ✅ Stable | WGSL |
| Storage buffers | ✅ Stable | GPU memory |
| timestamp-query | ✅ Stable | Profiling |
| subgroups | 🧪 Experimental | Warp ops |
| mesh-shading | 🧪 Experimental | GPU-driven |
| ray-tracing | 🧪 Experimental | HW RT |
| WebGLRenderer | ⚠️ Deprecated | Still works |
| ShaderMaterial+GLSL | ⚠️ Deprecated | Use TSL |
| sRGBEncoding | ❌ Removed | r152 |
| Geometry | ❌ Removed | r154 |

### Browser Support

| Browser | WebGPU | WebGL2 | WebGL1 |
|---|---|---|---|
| Chrome | 113+ | 56+ | 4+ |
| Edge | 113+ | 79+ | 12+ |
| Firefox | 141+ | 51+ | 4+ |
| Safari | 26+ | 15+ | 5+ |
| Samsung Internet | ❌ | 9+ | 4+ |

### Three.js Timeline

| Version | Date | Change | Impact |
|---|---|---|---|
| r152 | 2023-04 | Removed sRGBEncoding | breaking |
| r154 | 2023-07 | Removed Geometry | breaking |
| r155 | 2023-08 | WebGPURenderer experimental | feature |
| r163 | 2024-01 | TSL stabilized | feature |
| r167 | 2024-06 | WebGPURenderer default | feature |
| r170 | 2024-11 | WebGPURenderer stable | feature |
| r172 | 2025-01 | WebGLRenderer legacy | deprecation |

### Migration Checklist

- [ ] Replace `WebGLRenderer` → `WebGPURenderer`
- [ ] Convert `ShaderMaterial` → TSL `NodeMaterial`
- [ ] Replace `onBeforeCompile` → TSL nodes
- [ ] Update `outputColorSpace` (no `sRGBEncoding`)
- [ ] Replace `Geometry` → `BufferGeometry`
- [ ] Add `forceWebGL: true` for dev fallback
- [ ] Test on browsers without WebGPU
- [ ] Update compute shaders to WGSL

## کد مهم

```ts
// Check maturity before using
function useFeature(name: string): boolean {
  const f = WEBGPU_MATURITY.find(f => f.name === name);
  return f?.maturity === 'stable';
}

// Safe feature usage
if (useFeature('compute-shaders')) {
  // Use compute
} else {
  // CPU fallback
}
```

## اشتباهات رایج

- ❌ استفاده از experimental features در production → breakage.
- ❌ فرض WebGPU همه‌جا هست → Samsung Internet ندارد.
- ❌ نادیده گرفتن WebGLRenderer deprecated → هنوز کار می‌کند ولی legacy.
- ❌ فراموش کردن `forceWebGL` fallback → بعضی کاربران نمی‌توانند.
- ❌ upgrade Three.js بدون خواندن changelog → breaking changes.

## Design Notes

- Stable = production-ready.
- Experimental = behind flag، ممکن است تغییر کند.
- Deprecated = هنوز کار می‌کند ولی replacement دارد.
- Removed = دیگر وجود ندارد — باید migrate.

## جمع‌بندی

- WebGPU = stable و آماده production.
- TSL = stable، node-based shaders.
- Compute = stable، GPU parallelism.
- Experimental = subgroups, mesh-shading, ray-tracing.
- Migration = WebGLRenderer → WebGPURenderer.

## فاز ۸ تمام شد!

ماژول‌های ۱۰ (Physics)، ۱۱ (WebGPU) کامل شدند.

## لینک‌ها

- جلسهٔ ۱۰۶ — webgpu-fundamentals
- جلسهٔ ۱۱۰ — این جلسه
- جلسهٔ ۱۰۹ — feature-detection-fallback
