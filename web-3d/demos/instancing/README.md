# دموی ۱۰ — InstancedMesh (۵۰ هزار مکعب، ۱ draw call)

دموی واقعی از جلسهٔ ۳۵ (instancing) و مباحث gpu-draw-calls.

## اجرا

```bash
cd web-3d/demos/instancing
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- **یک `InstancedMesh` برای ۵۰٬۰۰۰ cube** — فقط ۱ draw call
- `setMatrixAt` + `instanceMatrix.needsUpdate` — آپدیت per-frame بدون allocation
- `setColorAt` — رنگ per-instance با گرادیان HSL
- `mesh.count` برای کنترل تعداد visible instances
- `frustumCulled = false` چون instanceها کل گرید را پوشش می‌دهند
- موج سینوسی روی گرید + اسلایدر count/speed
- `renderer.info` در readout — draw calls را ببین
