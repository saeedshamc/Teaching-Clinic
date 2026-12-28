# جلسهٔ ۲۶ — Responsive Design و Device Pixel Ratio

## اهداف

- Window resize handling را درست پیاده کنید.
- `devicePixelRatio` را برای retina displays به‌کار ببرید.
- Fullscreen mode را اضافه کنید.
- Adaptive quality برای mobile/desktop انتخاب کنید.

## پیش‌نیاز

جلسهٔ ۱۳، ۲۲

## مدت

۱ ساعت

## تئوری

### DPR — چرا مهم است؟

روی retina display (DPR=2)، بدون `setPixelRatio(2)` تصویر blurry است چون canvas resolution نصف pixel های واقعی است.

```ts
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // cap at 2
renderer.setSize(innerWidth, innerHeight);             // CSS pixels
// Actual buffer = innerWidth * DPR × innerHeight * DPR
```

### Resize Pattern

```ts
function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
window.addEventListener("resize", onResize);
```

### Container Resize (embedded)

برای canvas داخل div (نه fullscreen):

```ts
const observer = new ResizeObserver(entries => {
  const { width, height } = entries[0].contentRect;
  camera.aspect = width / height;
  renderer.setSize(width, height);
});
observer.observe(container);
```

### Adaptive Quality

| Device | DPR | Shadows | Antialias |
|---|---|---|---|
| Desktop | ≤2 | ✅ | ✅ |
| Mobile | ≤1.5 | conditional | ❌ |
| Low-end | 1 | ❌ | ❌ |

## کد مهم

```ts
// Setup once
setupResponsive(camera, renderer, { maxPixelRatio: 2 });

// Adaptive renderer creation
const quality = getAdaptiveQuality();
const renderer = new THREE.WebGLRenderer({
  antialias: quality.antialias,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(quality.pixelRatio);
renderer.shadowMap.enabled = quality.shadows;
```

## اشتباهات رایج

- ❌ فراموش `camera.aspect` update → تصویر کشیده.
- ❌ setPixelRatio بدون cap → memory waste روی 3x+ displays.
- ❌ resize listener بدون cleanup → memory leak در SPA.
- ❌ fullscreen بدون resize handling → broken layout.

## Design Notes

- DPR cap at 2 — بالاتر از آن diminishing returns.
- Mobile: antialias off، shadows conditional — battery life.
- ResizeObserver برای embedded canvases.

## جمع‌بندی

- `setPixelRatio(min(DPR, 2))` برای crisp rendering.
- ResizeObserver برای container-based layouts.
- Adaptive quality برای mobile performance.

## جلسهٔ بعد

جلسهٔ ۲۷ — Disposal و Memory Management.

## لینک‌ها

- جلسهٔ ۲۷ — disposal (cleanup resources)
- جلسهٔ ۱۲۴ — geometry/texture memory (فاز ۹)
- جلسهٔ ۱۴ — animation loop (resize در loop)
