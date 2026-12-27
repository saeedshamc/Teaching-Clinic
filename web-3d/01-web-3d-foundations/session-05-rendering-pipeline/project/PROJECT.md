# پروژهٔ جلسهٔ ۵ — Software Rasterizer

## شرح

یک software rasterizer ساده بساز که:
1. Triangle با flat color رسم کند
2. Z-buffer برای depth testing داشته باشد
3. Barycentric color interpolation پشتیبانی کند
4. ASCII output برای visualization داشته باشد
5. حداقل ۵ تست داشته باشد

## خروجی

- `src/rasterizer.ts` — کامل با drawTriangle (perspective) و drawTriangleOrtho
- `src/rasterizer.test.ts` — تست‌ها
- `demo.ts` — اسکریپت که یک cube یا sphere ساده render کند و ASCII چاپ کند
