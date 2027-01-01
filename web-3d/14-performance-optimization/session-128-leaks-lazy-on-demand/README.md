# جلسهٔ ۱۲۸ — Memory Leaks, Lazy Loading & On-Demand Rendering

## اهداف

- تشخیص memory leak در Three.js (geometry, material, texture).
- Lazy loading الگوها.
- On-demand rendering (فقط وقتی scene تغییر می‌کند).
- Intersection-based loading.

## پیش‌نیاز

جلسهٔ ۱۲۷ (adaptive-quality)

## مدت

۱ ساعت

## تئوری

### Memory Leaks در Three.js

شایع‌ترین علت: `geometry.dispose()` و `material.dispose()` فراموش شده. هر بار scene reload → GPU memory رشد می‌کند.

**Rule**: هر چیزی که `new` می‌شود و به GPU می‌رود، باید `dispose()` شود.

### الگوی درست Disposal

```ts
// وقتی object حذف می‌شود
scene.remove(mesh);
mesh.geometry.dispose();
mesh.material.dispose();
// اگر texture هم داشت:
mesh.material.map?.dispose();
```

### Lazy Loading

به جای load همه‌چیز upfront:

```ts
const loader = new LazyLoader(async (key) => {
  const gltf = await GLTFLoader.loadAsync(`/models/${key}.glb`);
  return gltf.scene;
});

// فقط وقتی نیاز است
const model = await loader.get('product-1');
```

### On-Demand Rendering

به جای `requestAnimationFrame` continuous، فقط وقتی scene تغییر می‌کند render کن:

```ts
const renderer = new OnDemandRenderer(() => {
  // render scene
});

// هر جا scene تغییر کرد:
renderer.invalidate(); // → render در frame بعد
```

**استفاده**: static scenes، configurators، maps — جایی که animation نیست.

### Intersection Observer

```ts
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) loadScene(entry.target.id);
  });
});
```

فقط وقتی user به section نزدیک شد → load کن.

## کد مهم

```ts
// Leak detection
const detector = new LeakDetector();
detector.alloc('geometry', 'g1');
// ... later
detector.free('geometry', 'g1');
if (detector.hasLeaks()) console.warn('Leaks:', detector.leaks());

// On-demand
const odRenderer = new OnDemandRenderer(renderScene);
button.addEventListener('click', () => {
  scene.rotation.y += 0.1;
  odRenderer.invalidate(); // only render once
});
```

## اشتباهات رایج

- ❌ Remove mesh بدون dispose → GPU memory leak.
- ❌ Load همه models upfront → slow initial load.
- ❌ Continuous render برای static scene → battery drain.
- ❌ Event listener بدون cleanup → memory leak.
- ❌ Texture بدون dispose → biggest leak source.

## Design Notes

- Dispose = responsibility of creator.
- Lazy = load on demand, not upfront.
- On-demand = render on change, not continuously.
- Intersection = spatial lazy loading.
- Measure memory regularly.

## جمع‌بندی

- Leak = alloc بدون free → dispose everything.
- Lazy = load when needed.
- On-demand = render when changed.
- Intersection = viewport-based loading.
- Cleanup = remove listeners, dispose resources.

## جلسهٔ بعد

پایان فاز ۹ — ماژول ۱۵ (SEO, Accessibility, Compatibility).

## لینک‌ها

- جلسهٔ ۱۲۷ — adaptive-quality
- جلسهٔ ۱۲۹ — seo-for-3d-sites (فاز ۱۰)
- جلسهٔ ۱۲۸ — این جلسه
