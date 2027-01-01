# تمرین‌های جلسهٔ ۱۲۲

## آسان

### ۱. Draw call count
`analyzeDrawCalls()` را برای یک scene با ۱۰ object تست کنید.

### ۲. Instancing detection
۵ object با geometry یکسان بسازید — آیا instancing opportunity پیدا می‌شود؟

## متوسط

### ۳. Batching recommendation
`recommendBatching()` را برای scene complex تست کنید — چه strategy پیشنهاد می‌دهد؟

### ۴. Budget check
`checkDrawCallBudget()` را برای ۱۵۰ draw call تست کنید — آیا fail می‌شود؟

## سخت

### ۵. Auto-instancer
یک function بنویسید که scene را scan کند و InstancedMesh بسازد — automatic optimization.

### ۶. Merge strategy
یک function بنویسید که static objects را با material یکسان merge کند.

## خیلی سخت

### ۷. Performance profiler
یک profiler بنویسید که draw calls و triangles را per-frame track کند — chart نمایش دهد.

### ۸. Dynamic batching
یک system بنویسید که dynamic objects را بر اساس distance batch کند — near = individual، far = merged.
