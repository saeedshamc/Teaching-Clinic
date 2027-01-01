# جلسهٔ ۱۳۱ — Compatibility & Fallbacks

## اهداف

- Feature detection برای WebGL2/WebGPU/WebXR.
- Graceful degradation سطوح مختلف.
- Static fallback برای no-WebGL.
- Low-power mode detection.
- Degradation plan.

## پیش‌نیاز

جلسهٔ ۱۳۰ (accessibility-3d)

## مدت

۱ ساعت

## تئوری

### سطوح Fallback

| Level | WebGL | Experience |
|---|---|---|
| **Full** | WebGPU یا WebGL2 | Full 3D, all features |
| **Reduced** | WebGL2 قدیمی | Basic 3D, no post-processing |
| **Static** | هیچ WebGL | HTML image + description |
| **Message** | JS disabled | noscript message |

### Feature Detection

```ts
const features = detectFeatures();
// { webgl2: true, webgpu: false, webxr: false, ... }
```

هر feature جداگانه check می‌شود — ممکن است WebGL2 باشد ولی WebGPU نباشد.

### Degradation Plan

بر اساس features + device power:

```ts
const plan = getDegradationPlan(features, isLowPower);
// { shadows: false, postProcessing: false, maxPixelRatio: 1, ... }
```

### Low-Power Detection

- `navigator.connection.saveData` → user prefers low data.
- Battery API → low battery = reduce quality.
- `prefers-reduced-motion` → reduce animations.

### Static Fallback

وقتی هیچ WebGL نیست:

```html
<div class="static-fallback">
  <img src="product.jpg" alt="Product">
  <p>Interactive 3D not available. View photos instead.</p>
</div>
```

## کد مهم

```ts
// Detect and plan
const features = detectFeatures();
const fallback = determineFallbackLevel(features);
const plan = getDegradationPlan(features, isLowPowerMode());

// Apply plan
renderer.setPixelRatio(Math.min(devicePixelRatio, plan.maxPixelRatio));
renderer.shadowMap.enabled = plan.shadows;
// disable post-processing if !plan.postProcessing
```

## اشتباهات رایج

- ❌ Assume WebGL2 always available → crash on old devices.
- ❌ No fallback → white screen.
- ❌ Ignore low-power mode → battery drain.
- ❌ Binary fallback (works/doesn't) → no graceful degradation.
- ❌ No static image fallback → poor UX.

## Design Notes

- Detect first, render second.
- Multiple fallback levels.
- Static image > nothing.
- Low-power = battery conscious.
- Progressive enhancement.

## جمع‌بندی

- Feature detection = check before use.
- Fallback levels = full/reduced/static/message.
- Degradation = reduce quality gracefully.
- Low-power = battery + data saving.
- Static fallback = always have plan B.

## جلسهٔ بعد

پایان فاز ۹ — ماژول ۱۶ Applied Domains (فاز ۱۰).

## لینک‌ها

- جلسهٔ ۱۳۰ — accessibility-3d
- جلسهٔ ۱۳۲ — product-configurator (فاز ۱۰)
- جلسهٔ ۱۳۱ — این جلسه
