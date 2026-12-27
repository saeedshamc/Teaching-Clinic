# تمرین‌های جلسهٔ ۹

## آسان

### ۱. Debounce loader
یک تابع `debounce(fn, ms)` بنویسید که اگر چندبار rapid صدا زده شد، فقط آخرین بار اجرا شود.

### ۲. Timeout wrapper
`importWithTimeout(loader, ms)` بنویسید که اگر loader بیش از ms طول کشید، reject کند.

## متوسط

### ۳. Progress bar data
با استفاده از `AssetLoader`، یک کلاس `LoadingBar` بسازید که `percent` را نگه دارد و متد `update(loader)` برای sync با آن دارد.

### ۴. Cache for dynamic imports
یک `ModuleCache` بنویسید که نتیجهٔ `importWithRetry` را cache کند تا import تکراری انجام نشود.

## سخت

### ۵. Priority queue loader
یک `PriorityAssetLoader` بسازید که assetها را بر اساس priority (0=critical، 1=high، 2=low) مرتب کند و criticalها را اول لود کند. assetهای low را با `requestIdleCallback` یا setTimeout لود کند.

## خیلی سخت

### ۶. Dependency graph loader
یک سیستم بسازید که assetها را به‌صورت graph تعریف کند (`model` به `texture` وابسته است). loader باید topological sort کند و فقط وقتی همهٔ dependencies آماده شدند، asset را لود کند. Cycle detection هم داشته باشد.
