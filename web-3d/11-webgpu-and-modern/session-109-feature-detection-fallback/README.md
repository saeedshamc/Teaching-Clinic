# جلسهٔ ۱۰۹ — Feature Detection & Graceful Fallback

## اهداف

- تشخیص قابلیت‌های GPU (WebGPU, WebGL2, WebGL1).
- انتخاب backend مناسب.
- Fallback chain: WebGPU → WebGL2 → WebGL1 → Canvas2D.
- Progressive enhancement و adaptive quality.

## پیش‌نیاز

جلسهٔ ۱۰۶ (webgpu-fundamentals)، جلسهٔ ۱۰۷ (three-webgpurenderer)

## مدت

۱ ساعت

## تئوری

### چرا Fallback مهم است؟

- ~۵٪ کاربران WebGPU ندارند (مرورگر قدیمی، GPU ضعیف، mobile).
- WebGL1 هنوز در بعضی دستگاه‌های قدیمی هست.
- حتی بدون GPU، سایت باید کار کند (Canvas2D یا static).

### Detection Strategy

```ts
// ۱. WebGPU — سریع‌ترین چک
const hasWebGPU = 'gpu' in navigator;

// ۲. WebGL2 — ساخت canvas و getContext
const canvas = document.createElement('canvas');
const gl2 = canvas.getContext('webgl2');
const hasWebGL2 = !!gl2;

// ۳. WebGL1 — fallback
const gl1 = canvas.getContext('webgl');
const hasWebGL1 = !!gl1;
```

### Backend Selection Matrix

| Priority | Condition | Backend | Tier |
|---|---|---|---|
| 1 | `navigator.gpu` + preferWebGPU | WebGPU | high |
| 2 | `webgl2` context | WebGL2 | medium |
| 3 | `webgl1` context | WebGL1 | low |
| 4 | هیچ‌کدام | Canvas2D | minimal |

### Progressive Enhancement

به‌جال «all or nothing»، قابلیت‌ها را لایه‌ای اضافه کنید:

```ts
// Base: همیشه کار کند
renderBasic(canvas); // Canvas2D static image

// Enhancement 1: WebGL1
if (hasWebGL1) upgradeToWebGL1();

// Enhancement 2: WebGL2
if (hasWebGL2) upgradeToWebGL2();

// Enhancement 3: WebGPU
if (hasWebGPU) upgradeToWebGPU();
```

### Adaptive Quality

بر اساس tier، complexity صحنه را کم کنید:

| Tier | Max Objects | Max Texture | DPR | Effects |
|---|---|---|---|---|
| high | همه | 8K | 2x | bloom, DOF, SSAO |
| medium | medium+ | 4K | 1.5x | bloom only |
| low | simple | 2K | 1x | none |
| minimal | static | 1K | 1x | none |

### Device Pixel Ratio

```ts
function optimalDPR(tier: QualityTier, nativeDPR: number): number {
  const caps = { high: 2, medium: 1.5, low: 1, minimal: 1 };
  return Math.min(nativeDPR, caps[tier]);
}
```

## کد مهم

```ts
// Full detection + selection
const caps = detectCapabilities();
const choice = chooseBackend(caps, {
  preferWebGPU: true,
  minTier: 'medium',
  requireFloatTextures: false,
});

if (choice.backend === 'webgpu') {
  initWebGPU(canvas);
} else if (choice.backend === 'webgl2') {
  initWebGL2(canvas);
} else {
  showFallbackMessage();
}
```

## اشتباهات رایج

- ❌ فرض WebGL2 همه‌جا هست → WebGL1 fallback لازم.
- ❌ بدون Canvas2D fallback → سایت برای بعضی کاربران خالی است.
- ❌ ignore devicePixelRatio → blurriness روی retina.
- ❌ static fallback بدون محتوای HTML → SEO و accessibility ضربه می‌خورد.
- ❌ minTier خیلی بالا → کاربران ضعیف‌تر می‌شوند.

## Design Notes

- Fallback = accessibility + SEO.
- Progressive enhancement = best of both worlds.
- Tier-based quality = performance on all devices.
- Canvas2D = last resort ولی بهتر از هیچ.

## جمع‌بندی

- Detection = navigator.gpu + canvas.getContext.
- Backend chain = WebGPU → WebGL2 → WebGL1 → Canvas2D.
- Progressive enhancement = لایه‌ای.
- Adaptive quality = tier-based.
- DPR = performance vs sharpness.

## جلسهٔ بعد

جلسهٔ ۱۱۰ — Stable vs Experimental (پایان فاز ۸).

## لینک‌ها

- جلسهٔ ۱۰۶ — webgpu-fundamentals
- جلسهٔ ۱۰۸ — tsl-compute
- جلسهٔ ۸ — webgl-vs-webgpu-loop
