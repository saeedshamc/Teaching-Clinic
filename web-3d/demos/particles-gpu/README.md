# دموی ۶ — GPU Particles

دموی واقعی از جلسات ۳۷ (particles-points) و ۱۰۸ (tsl-compute): particles کاملاً GPU-driven.

## اجرا

```bash
cd web-3d/demos/particles-gpu
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- **۱۰۰٬۰۰۰ particle** — موقعیت‌ها کاملاً در vertex shader محاسبه می‌شوند
- CPU فقط یک‌بار bufferها را upload می‌کند — صفر کار per-frame
- الگوی spiral galaxy: orbit + vertical drift + radial pulse
- Mouse repulsion uniform
- `gl_PointSize` با distance attenuation
- `setDrawRange` برای کنترل تعداد visible particles
- Additive blending + soft circular points در fragment shader
- `prefers-reduced-motion` → زمان فریز
