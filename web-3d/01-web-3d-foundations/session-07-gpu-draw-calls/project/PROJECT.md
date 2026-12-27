# پروژهٔ جلسهٔ ۷ — Draw Call Analyzer

## شرح

یک draw call analyzer برای Three.js scene بساز:

1. `SceneAnalyzer` که scene را traverse کند و draw calls را بشمارد
2. `report()` که triangles, vertices, draw calls, materials را گزارش دهد
3. `suggestOptimizations()` که بهینه‌سازی‌های ممکن را پیشنهاد دهد
4. Integration با `renderer.info` برای real data

## خروجی

- `src/analyzer.ts` — analyzer class
- `src/analyzer.test.ts` — تست با mock scene
- README با نمونهٔ خروجی
