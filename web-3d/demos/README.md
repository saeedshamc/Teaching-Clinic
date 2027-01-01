# Demos — پروژه‌های تعاملی دورهٔ web-3d

دوازده دموی مستقل و واقعی که مباحث کلیدی دوره را به‌صورت تعاملی نشان می‌دهند.
همه با **Vite + Three.js** (از `web-3d/node_modules` ریشه) — بدون نصب جداگانه.

| دمو | مباحث مرتبط | اجرا |
|---|---|---|
| [scroll-landing](scroll-landing/) | جلسات ۹۴، ۱۴۶ — scroll-driven 3D | `cd scroll-landing && npx vite` |
| [product-configurator](product-configurator/) | جلسات ۱۳۲، ۱۴۷ — variants، materials، pricing | `cd product-configurator && npx vite` |
| [data-viz](data-viz/) | جلسات ۱۳۴، ۱۴۸ — chartها، KPI، normalization | `cd data-viz && npx vite` |
| [shader-playground](shader-playground/) | جلسات ۶۳–۷۰ — GLSL، fbm، uniforms | `cd shader-playground && npx vite` |
| [physics-sandbox](physics-sandbox/) | جلسات ۱۰۱–۱۰۵ — Verlet، collisions، fake physics | `cd physics-sandbox && npx vite` |
| [particles-gpu](particles-gpu/) | جلسات ۳۷، ۱۰۸ — GPU particles، vertex-shader sim | `cd particles-gpu && npx vite` |
| [audio-reactive](audio-reactive/) | جلسهٔ ۱۰۰ — Web Audio → shader uniforms | `cd audio-reactive && npx vite` |
| [model-viewer](model-viewer/) | جلسات ۴۱–۴۲، ۵۷ — glTF export/import round-trip | `cd model-viewer && npx vite` |
| [post-processing](post-processing/) | جلسات ۳۲–۳۴ — bloom، DoF، vignette، composer | `cd post-processing && npx vite` |
| [instancing](instancing/) | جلسهٔ ۳۵ — InstancedMesh، ۵۰k objects در ۱ draw call | `cd instancing && npx vite` |
| [env-lighting](env-lighting/) | جلسات ۳۰–۳۱ — RoomEnvironment، PMREM، IBL، PBR | `cd env-lighting && npx vite` |
| [morph-animation](morph-animation/) | جلسات ۹۱–۹۲ — morph targets، AnimationMixer، bone rig | `cd morph-animation && npx vite` |

## Build همه

```bash
cd web-3d/demos/<demo-name>
npx vite build   # خروجی در dist/
```

## اصول مشترک

- بدون asset خارجی — همه‌چیز procedural یا self-contained
- `prefers-reduced-motion` رعایت شده
- بدون allocation در حلقهٔ رندر
- ARIA labels و keyboard-accessible controls
- `vite build` همه verify شده (gzip ~۱۱۸–۱۶۱KB شامل three.js)
