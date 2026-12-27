# جلسهٔ ۱ — نقشهٔ وب ۳بعدی و ابزارها

## اهداف یادگیری
- بفهمی «وب ۳بعدی» دقیقاً چیست و چه چیزی می‌سازد
- چطور GPU و قابلیت‌های WebGL2/WebGPU سیستم را بررسی کنی
- تشخیص renderer نرم‌افزاری (software rendering) و پیامدهایش
- انتخاب backend مناسب و تنظیم quality tier

## پیش‌نیازها
- آشنایی مقدماتی با JavaScript و مرورگر
- هیچ چیز از Three.js لازم نیست — این جلسه fundamentals است

## مدت پیشنهادی
۱ ساعت

## تئوری

### وب ۳بعدی چیست؟

وقتی می‌گوییم «سایت ۳بعدی»، در واقع این زنجیره را داریم:

```
JavaScript/TypeScript → Canvas API → WebGL/WebGPU → GPU → pixels روی صفحه
```

- **Canvas** فقط یک bitmap دوبعدی است؛ هیچ «۳بعدی»ای در خود ندارد.
- **WebGL** (OpenGL ES روی GPU) کار سنگین را انجام می‌دهد: vertex processing، rasterization، fragment shading.
- **WebGPU** نسل جدید است: compute shaders واقعی، کنترل بهتر memory، و آینده‌دارتر.
- **Three.js** روی WebGL/WebGPU سوار می‌شود تا API دوستی برای صحنه‌سازی بدهد.

### GPU و Renderer

GPU واقعی (NVIDIA/AMD/Intel discrete یا integrated مدرن) می‌تواند میلیون‌ها polygon را real-time رندر کند. اما:

- **SwiftShader / llvmpipe / softpipe** = رندر روی CPU (نرم‌افزاری). Frame rate وحشتناک، باتری می‌خورد.
- مرورگرها وقتی GPU در دسترس نباشد (VM بدون passthrough، درایور خراب، `--disable-gpu`) به software fallback می‌روند.
- تشخیص آن با `WEBGL_debug_renderer_info` ممکن است — extension که vendor/renderer واقعی را می‌دهد.

### چرا مهم است؟

یک سایت ۳بعدی باید روی طیف وسیعی از دستگاه‌ها کار کند: از RTX 4090 تا لپ‌تاپ ضعیف و مرورگر بدون GPU. استراتژی درست: **تشخیص → انتخاب backend → تنظیم کیفیت**.

## walkthrough کد

`src/detect.ts` — منطق خالص و قابل تست:
- `isSoftwareRenderer()` — تشخیص rendererهای CPU-based با لیست نام‌ها
- `pickBackend()` — اولویت WebGPU > WebGL2 > WebGL1
- `estimatePerfTier()` — high/medium/low/fallback بر اساس GPU
- `qualityForTier()` — تنظیمات pixelRatio، نورها، سایه‌ها، post-processing

`src/browser-detect.ts` — کد سمت مرورگر:
- `detectFeatures()` — ساخت canvas آفلاین، probe کردن webgl2/webgl/webgpu، خواندن GPU info
- `applyQuality()` — اعمال pixel ratio cap روی renderer

## چیزی که باید روی صفحه ببینی

در مرورگر (مثلاً `chrome://gpu` یا `edge://gpu`):
- `Graphics Feature Status` → `WebGL` باید `Hardware accelerated`
- `glxInfo`/`Video Decode` → نام GPU واقعی
- `WebGPU` → در Chrome جدید باید فعال باشد

## «چه چیزی خراب می‌شود»

- **صفحهٔ سیاه** — معمولاً WebGL context ساخته نشده؛ `canvas.getContext('webgl2')` را چک کن.
- **FPS یک‌رقمی** — احتمالاً software renderer؛ با detect.ts چک کن.
- **`WEBGL_debug_renderer_info` در دسترس نیست** — بعضی مرورگرها آن را محدود کرده‌اند؛ fallback کن به نام‌های عمومی.
- **WebGPU در http://localhost کار می‌کند ولی روی http://IP نه** — WebGPU فقط در secure context (HTTPS یا localhost) فعال است.

## بهترین Practices و Checklist

- [ ] قبل از هر چیز `detectFeatures()` را اجرا کن
- [ ] اگر `recommendedBackend === "none"` → fallback HTML/CSS به جای canvas
- [ ] `pixelRatio` را cap کن (حداکثر ۲) — بالاتر فقط باتری/حافظه می‌سوزاند
- [ ] روی tier `low` سایه‌ها و post-processing را خاموش کن
- [ ] `prefers-reduced-motion` را احترام بگذار

## خلاصه

وب ۳بعدی = JavaScript + Canvas + WebGL/WebGPU + GPU. قبل از نوشتن هر scene، capability دستگاه را بشناس: backend را انتخاب کن، quality tier را تنظیم کن، و برای دستگاه‌های بدون GPU fallback داشته باش.

**جلسهٔ بعدی:** first-vite-threejs-project — اولین پروژهٔ Vite + Three.js با اولین cube چرخان
