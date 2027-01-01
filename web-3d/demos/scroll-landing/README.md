# دموی ۱ — Scroll-Driven 3D Landing

دموی واقعی از جلسات ۹۴ (scroll-driven-3d) و ۱۴۶ (capstone-scroll-landing).

## اجرا

```bash
cd web-3d/demos/scroll-landing
npx vite        # dev server
npx vite build  # production build → dist/
```

Vite و three از `web-3d/node_modules` ریشه resolve می‌شوند — نصب جداگانه لازم نیست.

## چه چیزی پوشش داده می‌شود

- اسکرول → یک مقدار normalized `progress` (0..1)
- دوربین با easing در تونل حرکت می‌کند
- استخر ringهای Torus با متریال emissive و رنگ HSL
- ۱۲۰۰ particle با BufferGeometry (بدون allocation در حلقه)
- fog و background که با progress تغییر می‌کنند
- progress bar و `prefers-reduced-motion`
