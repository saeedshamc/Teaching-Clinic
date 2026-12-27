# پروژهٔ جلسهٔ ۸ — FPS Monitor

یک کلاس `FPSMonitor` بسازید که در هر ثانیه fps فعلی را با console.log گزارش دهد و وقتی fps زیر ۳۰ رفت، هشدار "LOW FPS" چاپ کند.

## اجرا

```bash
cd web-3d/01-web-3d-foundations/session-08-webgl-vs-webgpu-loop
npx vitest run src/renderloop.test.ts
```

## ساختار

- `src/renderloop.ts` — `AnimationClock` و `FixedTimestepLoop` موجود است
- `src/fps-monitor.ts` — فایل خودتان را بسازید
- `src/fps-monitor.test.ts` — تست‌های خودتان
