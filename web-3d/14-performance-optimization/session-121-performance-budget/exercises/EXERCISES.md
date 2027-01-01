# تمرین‌های جلسهٔ ۱۲۱

## آسان

### ۱. Budget check
`DEFAULT_BUDGET` را برای یک typical 3D site تنظیم کنید — آیا limits realistic هستند؟

### ۲. Metrics collection
یک metrics object بسازید که bundle size، draw calls، FPS را شامل شود.

## متوسط

### ۳. Violation detection
`checkBudget()` را برای metrics خوب و بد تست کنید — آیا violations درست detect می‌شوند؟

### ۴. Tier selection
`getBudgetForDevice()` را برای هر tier تست کنید — آیا limits درست scale می‌شوند؟

## سخت

### ۵. CI integration
یک script بنویسید که در CI اجرا شود — اگر budget violate شد fail کند.

### ۶. Auto-budget
یک function بنویسید که device capabilities را بگیرد و budget مناسب پیشنهاد دهد.

## خیلی سخت

### ۷. Budget dashboard
یک dashboard بسازید که metrics را در زمان واقعی نشان دهد — gauge برای هر metric.

### ۸. Historical tracking
یک system بنویسید که performance را over time track کند — آیا improving یا degrading؟
