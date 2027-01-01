# راه‌حل تمرین‌های جلسهٔ ۱۰۹

## ۱. Capability detection

```ts
const caps = detectCapabilities({
  navigator: { gpu: {} },
  document: { createElement: () => fakeCanvasWithWebGL2 },
});
expect(caps.webgpu).toBe(true);
expect(caps.webgl2).toBe(true);
```

## ۲. Backend choice

```ts
// WebGPU available
chooseBackend(mockCaps({ webgpu: true, webgl2: true })) → 'webgpu'
// Only WebGL2
chooseBackend(mockCaps({ webgl2: true })) → 'webgl2'
// Nothing
chooseBackend(mockCaps()) → 'canvas2d'
```

## ۳. Fallback chain

```ts
const fb = new RendererFallback(caps);
await fb.init();
console.log(fb.getAttempts()); // ['webgpu'] or ['webgl2'] or ...
```

## ۴. Scene adaptation

```ts
const scene = { objects: [simple, medium, complex] };
adaptSceneForTier(scene, 'low').objects.length === 1;
adaptSceneForTier(scene, 'high').objects.length === 3;
```

## ۵. Progressive enhancement

```ts
async function initRenderer(canvas: HTMLCanvasElement) {
  const caps = detectCapabilities();
  
  // Always: static fallback
  renderStatic(canvas);
  
  // Try enhance
  if (caps.webgpu) {
    try { return await initWebGPU(canvas); } catch {}
  }
  if (caps.webgl2) {
    try { return await initWebGL2(canvas); } catch {}
  }
  if (caps.webgl1) {
    try { return await initWebGL1(canvas); } catch {}
  }
  // Static remains
}
```

## ۶. DPR strategy

```ts
class DynamicResolution {
  private dpr = 2;
  update(fps: number) {
    if (fps < 30 && this.dpr > 1) this.dpr -= 0.25;
    else if (fps > 55 && this.dpr < 2) this.dpr += 0.25;
    renderer.setPixelRatio(this.dpr);
  }
}
```

## ۷. Feature matrix

```ts
const FEATURE_MAP = {
  'float-textures': 'HDR rendering, post-processing',
  'instancing': 'Large particle systems',
  'msaa': 'Anti-aliasing',
  'compute': 'GPU simulation, GPGPU',
  'texture-compression': 'Faster loading',
};
```

## ۸. Degradation UX

```html
<div id="webgl-warning" hidden>
  <p>برای تجربهٔ سه‌بعدی بهتر، لطفاً مرورگر خود را به‌روزرسانی کنید.</p>
</div>
<script>
  if (!detectCapabilities().webgl2) {
    document.getElementById('webgl-warning').hidden = false;
  }
</script>
```
