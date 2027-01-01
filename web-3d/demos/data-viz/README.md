# دموی ۳ — 3D Data Visualization Dashboard

دموی واقعی از جلسات ۱۳۴ (data-visualization) و ۱۴۸ (capstone-data-viz-dashboard).

## اجرا

```bash
cd web-3d/demos/data-viz
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- Bar chart سه‌بعدی با `BoxGeometry` (pivot در کف → scale.y انیمیشنی)
- سه dataset (Revenue / Users / Sessions) با tab switch
- نرمال‌سازی ارتفاع‌ها (`normalize` — منطق `createBarChart` در capstone-148)
- KPI footer: total، peak (با ماه)، average
- Peak marker متحرک (octahedron طلا) بالای بلندترین ستون
- easing روی ارتفاع barها (exponential ease در حلقه)
- Grid floor، shadow، OrbitControls
