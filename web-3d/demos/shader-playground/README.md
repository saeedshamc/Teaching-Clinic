# دموی ۴ — Shader Playground

دموی واقعی از جلسات ۶۳–۷۰ (ماژول ۰۷ Shaders): GLSL، uniforms، noise/fbm، ShaderMaterial.

## اجرا

```bash
cd web-3d/demos/shader-playground
npx vite        # dev server → fullscreen shader
npx vite build
```

## چه چیزی پوشش داده می‌شود

- `ShaderMaterial` با vertex/fragment shader کامل (نه Raw — از uniformهای three استفاده می‌کند)
- تابع‌های کلاسیک: `hash`، `noise`، `fbm` (۵ اکتاو domain-warped)
- سه uniform: `uTime`، `uMouse` (تعاملی — موج به‌سمت کرسر)، `uScale`
- ۴ palette با `vec3` uniform colors
- `prefers-reduced-motion` → زمان فریز می‌شود ولی کنترل‌ها کار می‌کنند
- بدون هیچ texture یا asset — کاملاً procedural
