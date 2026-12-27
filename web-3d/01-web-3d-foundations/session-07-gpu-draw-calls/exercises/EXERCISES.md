# تمرین‌ها — جلسهٔ ۷

## آسان

1. برای `analyzeScene` یک `byGeometry` breakdown اضافه کن.
2. یک `isBottleneck()` تابع بنویس که بگوید bottleneck draw calls است یا triangles.
3. برای `estimateMemory` texture memory را هم realistic‌تر حساب کن (مثلاً 2K texture ≈ 16MB).

## متوسط

4. یک `SceneOptimizer` کلاس بساز که scene را analyze کند و لیست بهینه‌سازی‌ها را مرتب بر اساس impact بدهد.
5. `suggestOptimization` را گسترش بده که برای objectهای dynamic (moving) merging را پیشنهاد ندهد.
6. یک `DrawCallBudget` کلاس بساز که budget تنظیم کند و اگر exceed شد alert بدهد.

## سخت

7. یک `Batcher` بساز که meshها را بر اساس material group کند و batch شده‌ها را برگرداند.
8. برای `estimateMemory` GPU-specific calculation اضافه کن (VBO overhead, index buffer).
9. یک `PerformancePredictor` بساز که بر اساس hardware tier و scene complexity، FPS تخمین بزند.
