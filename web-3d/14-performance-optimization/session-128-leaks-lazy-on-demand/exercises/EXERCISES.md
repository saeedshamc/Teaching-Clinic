# تمرین‌های جلسهٔ ۱۲۸

## آسان

### ۱. Leak detection
یک LeakDetector بسازید — ۲ alloc و ۱ free — آیا leak دارد؟

### ۲. Lazy loader
یک LazyLoader بسازید که string برگرداند — `get('test')` چه برمی‌گرداند؟

## متوسط

### ۳. Cache hit
`loader.get('a')` را دو بار صدا بزنید — آیا loader دوباره اجرا می‌شود؟

### ۴. Concurrent dedup
سه `get('a')` همزمان — loader چند بار اجرا می‌شود؟

## سخت

### ۵. On-demand render
یک OnDemandRenderer بسازید — چند بار `invalidate()` صدا بزنید — چند بار render می‌شود؟

### ۶. Intersection loading
یک LazySceneLoader بسازید — فقط visible scenes load شوند.

## خیلی سخت

### ۷. Full disposal pattern
یک function بنویسید که mesh و تمام resources آن (geometry, material, textures) را dispose کند.

### ۸. Memory monitor
یک class بنویسید که `renderer.info.memory` را track کند و leak trend را گزارش دهد.
