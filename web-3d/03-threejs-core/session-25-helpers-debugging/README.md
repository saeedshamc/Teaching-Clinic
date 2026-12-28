# جلسهٔ ۲۵ — Helpers و Debugging Tools

## اهداف

- `AxesHelper`، `GridHelper`، `BoxHelper` را برای debugging استفاده کنید.
- FPS counter و render stats را پیاده کنید.
- `renderer.info` را برای performance monitoring بخوانید.
- lil-gui برای runtime parameter tweaking.

## پیش‌نیاز

جلسهٔ ۲۳

## مدت

۱ ساعت

## تئوری

### Built-in Helpers

| Helper | Purpose |
|---|---|
| `AxesHelper` | RGB axes (X=red, Y=green, Z=blue) |
| `GridHelper` | ground reference |
| `BoxHelper` | bounding box of object |
| `ArrowHelper` | direction vector |
| `CameraHelper` | camera frustum visualization |
| `SkeletonHelper` | bone visualization |

### renderer.info

```ts
renderer.info.render.calls      // draw calls
renderer.info.render.triangles  // triangle count
renderer.info.memory.geometries // GPU geometry count
renderer.info.memory.textures   // GPU texture count
```

این‌ها را هر frame یا هر ثانیه بخوانید — برای performance profiling.

### lil-gui

```ts
import GUI from "lil-gui";
const gui = new GUI();
gui.add(obj, "rotationSpeed", 0, 10);
gui.addColor(obj.material, "color");
```

## کد مهم

```ts
// FPS counter
let frames = 0, lastTime = performance.now();
function animate() {
  frames++;
  if (performance.now() - lastTime >= 1000) {
    fps = Math.round(frames * 1000 / (performance.now() - lastTime));
    frames = 0; lastTime = performance.now();
  }
}
```

## اشتباهات رایج

- ❌ فراموش کردن helpers در production → باید conditional باشند.
- ❌ stats.update() هر frame → overhead. هر ۱ ثانیه کافی است.
- ❌ BoxHelper برای object بزرگ → می‌تواند گمراه‌کننده باشد.

## Design Notes

- AxesHelper در dev mode only — `if (import.meta.env.DEV)`.
- lil-gui برای designer-friendly tweaking — hide in production.
- FPS color coding: green >50, yellow 30-50, red <30.

## جمع‌بندی

- Helpers برای visual debugging.
- renderer.info برای quantitative metrics.
- lil-gui برای rapid prototyping.

## جلسهٔ بعد

جلسهٔ ۲۶ — Responsive Design و Device Pixel Ratio.

## لینک‌ها

- جلسهٔ ۱۴ — animation loop (fps measurement)
- جلسهٔ ۲۷ — disposal (cleanup helpers)
- جلسهٔ ۱۲۶ — GPU profiling (فاز ۹)
