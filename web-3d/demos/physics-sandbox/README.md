# دموی ۵ — Physics Sandbox

دموی واقعی از جلسات ۱۰۱–۱۰۵ (ماژول ۱۰ Physics): Verlet integration، constraints، sphere collisions.

## اجرا

```bash
cd web-3d/demos/physics-sandbox
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- **Verlet rope**: ۲۲ نقطه، ۶ iteration از distance constraints — منطق `faked-physics` جلسهٔ ۱۰۵
- anchor قابل drag با raycasting روی صفحهٔ Again
- **Sphere balls**: گرانش، bounce روی floor/walls، pairwise collision با positional correction + impulse
- تعامل rope↔ball (rope به ballها force می‌دهد)
- بدون هیچ dependency — همه‌چیز vanilla Three.js
