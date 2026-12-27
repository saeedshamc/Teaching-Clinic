# پروژهٔ جلسهٔ ۱ — Feature Detection Report

## شرح

یک صفحهٔ HTML ساده بساز که:
1. `detectFeatures()` را اجرا کند
2. نتیجه را به صورت table نمایش دهد (webgl1, webgl2, webgpu, GPU, backend, tier)
3. دکمه‌ای برای اجرای benchmark ساده (FPS test با چند object)
4. recommendations بر اساس tier نمایش دهد

## خروجی

- `index.html` — صفحه با table و دکمه
- `src/report.ts` — logic نمایش گزارش
- حداقل ۱ تست برای logic جدید

## راهنمایی

- از `browser-detect.ts` استفاده کن
- برای benchmark می‌توانی از Three.js ساده استفاده کنی یا فعلاً placeholder بگذار
- طراحی باید mobile-friendly باشد
