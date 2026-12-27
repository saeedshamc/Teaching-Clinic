# جلسهٔ ۸ — WebGL vs WebGPU و حلقهٔ رندر (Render Loop)

## اهداف یادگیری

- تفاوت WebGL و WebGPU را از نظر API، زبان شیدر و قابلیت‌ها بشناسید.
- حلقهٔ رندر (`requestAnimationFrame`) و اندازه‌گیری delta time را درک کنید.
- حلقهٔ زمان ثابت (fixed timestep) برای فیزیک و منطق را پیاده کنید.
- روش انتخاب renderer بر اساس قابلیت مرورگر را پیاده کنید.

## پیش‌نیازها

- جلسهٔ ۷ — GPU و Draw Callها

## مدت پیشنهادی

۱٫۵ ساعت

## تئوری

### WebGL vs WebGPU

| | WebGL 2 | WebGPU |
|---|---|---|
| API | OpenGL ES 3.0 | API مدرن (D3D12/Metal/Vulkan abstraction) |
| زبان شیدر | GLSL ES 3.00 | WGSL |
| Compute shader | ❌ | ✅ |
| پشتیبانی مرورگر | همه‌جا | Chrome 113+، Safari 18+، Firefox 141+ |
| وضعیت Three.js | `WebGLRenderer` (بالغ) | `WebGPURenderer` + TSL (جدید) |

**قاعدهٔ عملی:** WebGPU آینده است ولی هنوز ناقص است. در production از WebGL استفاده کنید و WebGPU را پشت feature detection نگه دارید.

### حلقهٔ رندر

```ts
function animate() {
  requestAnimationFrame(animate); // فریم بعد را رزرو کن
  const delta = clock.getDelta();  // ثانیه‌های گذشته از فریم قبل
  mesh.rotation.y += delta * speed; // سرعت frame-rate independent
  renderer.render(scene, camera);
}
animate();
```

**چرا `delta`؟** اگر روی ۶۰fps می‌چرخید و کاربر روی ۳۰fps است، `rotation += 0.01` نصف سرعت می‌چرخد. با `delta` حرکت همیشه یکسان است.

### دو الگوی زمان‌بندی

- **Variable timestep** (`AnimationClock`): هر فریم delta واقعی — ساده، برای انیمیشن‌ها.
- **Fixed timestep** (`FixedTimestepLoop`): منطق فیزیک با گام ثابت (مثلاً ۱/۶۰ثانیه) — deterministic، بدون tunneling.

الگوی درست: physics با fixed timestep، render با هر فریم.

## کد مهم

### AnimationClock — delta time با clamp

```ts
const maxDelta = 0.1; // حداکثر ۱۰۰ms — جلوگیری از spiral of death
if (delta > maxDelta) { delta = maxDelta; }
```

اگر تب مرورگر برای ۵ ثانیه مخفی بود، delta = ۵ ثانیه می‌شد و آبجکت با سرعت نجومی پرتاب می‌شد. clamp این را می‌بندد.

### FixedTimestepLoop — accumulator pattern

```ts
this.accumulator += delta;
while (this.accumulator >= this.fixedDt && steps < this.maxSteps) {
  this.accumulator -= this.fixedDt;
  steps++;
}
```

accumulator زمان اضافی را نگه می‌دارد تا فریم بعدی جبران شود — فیزیک بدون پرش یا کندی.

### chooseRenderer

```ts
chooseRenderer(preferWebGPU, webglAvailable, webgpuAvailable)
// → "webgpu" | "webgl" | "none"
```

ترتیب اولویت: WebGPU اگر خواسته و موجود است، بعد WebGL، بعد هیچ‌کدام (پیام fallback).

## اشتباهات رایج

- ❌ استفاده از `Date.now()` به‌جای timestamp آرگومان `requestAnimationFrame` — در تست و throttle دقت از دست می‌رود.
- ❌ فراموش کردن clamp روی delta — tab hidden → پرش بزرگ.
- ❌ اجرای فیزیک با delta متغیر — nondeterministic.
- ❌ فرض این‌که WebGPU همه‌جا هست — بدون fallback کرش می‌کند.

## نکات Debug

- `clock.stats` در `AnimationClock` فریم‌ریت و dropped frames را نشان می‌دهد — برای تشخیص jank.
- در DevTools → Rendering → FPS meter، fps واقعی را ببینید.
- اگر fps پایین آمد، اول draw callها را چک کنید (جلسهٔ ۷).

## Design Notes

حلقهٔ درست، پایهٔ همهٔ چیزهایی است که در فازهای بعد می‌آموزید: انیمیشن (فاز ۹)، فیزیک (فاز ۱۰)، post-processing (فاز ۴). هر چیز که «در هر فریم» اجرا می‌شود باید frame-rate independent باشد.

## جمع‌بندی

- WebGL بالغ و همه‌جا هست؛ WebGPU آینده‌دار ولی محدود.
- همیشه از `delta` استفاده کنید، نه ثوابت per-frame.
- برای فیزیک: fixed timestep با accumulator.

## جلسهٔ بعد

جلسهٔ ۹ — ماتریس‌ها و ترنسفورم‌ها: تبدیل‌های 3D با `Matrix4` و `Matrix3`.

## لینک‌های مرتبط

- جلسهٔ ۷ — GPU و Draw Callها
- جلسهٔ ۶ — دوربین‌ها و پروجکشن‌ها
- جلسهٔ ۱۲ — math foundations (ماتریس‌ها)
