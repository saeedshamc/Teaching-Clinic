# Demos — پروژه‌های تعاملی دورهٔ web-3d

چهار دموی مستقل و واقعی که مباحث کلیدی دوره را به‌صورت تعاملی نشان می‌دهند.
همه با **Vite + Three.js** (از `web-3d/node_modules` ریشه) — بدون نصب جداگانه.

| دمو | مباحث مرتبط | اجرا |
|---|---|---|
| [scroll-landing](scroll-landing/) | جلسات ۹۴، ۱۴۶ — scroll-driven 3D | `cd scroll-landing && npx vite` |
| [product-configurator](product-configurator/) | جلسات ۱۳۲، ۱۴۷ — variants، materials، pricing | `cd product-configurator && npx vite` |
| [data-viz](data-viz/) | جلسات ۱۳۴، ۱۴۸ — chartها، KPI، normalization | `cd data-viz && npx vite` |
| [shader-playground](shader-playground/) | جلسات ۶۳–۷۰ — GLSL، fbm، uniforms | `cd shader-playground && npx vite` |

## Build همه

```bash
cd web-3d/demos/<demo-name>
npx vite build   # خروجی در dist/
```

## اصول مشترک

- بدون asset خارجی — همه‌چیز procedural
- `prefers-reduced-motion` رعایت شده
- بدون allocation در حلقهٔ رندر
- ARIA labels و keyboard-accessible controls
