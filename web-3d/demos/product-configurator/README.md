# دموی ۲ — Product Configurator

دموی واقعی از جلسات ۱۳۲ (product-configurator) و ۱۴۷ (capstone-product-configurator).

## اجرا

```bash
cd web-3d/demos/product-configurator
npx vite        # dev server → UI + صحنهٔ سه‌بعدی
npx vite build
```

## چه چیزی پوشش داده می‌شود

- محصول procedural (صندلی: seat، back، armrest، legs)
- انتخاب رنگ → تغییر `material.color` به‌صورت real-time
- انتخاب material → تغییر `roughness`/`metalness`
- انتخاب size → تغییر `scale`
- محاسبهٔ قیمت: base + deltaها (منطق capstone-147)
- OrbitControls برای چرخش/زوم
- ARIA: `aria-pressed` روی swatchها، `role="status"` برای toast
- Shadow mapping و light rig (key + rim + ambient)
