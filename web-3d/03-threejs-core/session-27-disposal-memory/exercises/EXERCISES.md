# تمرین‌های جلسهٔ ۲۷

## آسان

### ۱. Dispose on remove
یک button اضافه کنید که آخرین object را حذف و dispose کند — renderer.info.memory قبل/بعد را مقایسه کنید.

### ۲. Shared geometry
دو mesh با یک geometry بسازید — فقط یک بار dispose شود.

## متوسط

### ۳. Object pool
یک pool برای sphereها بسازید — به‌جای create/dispose، reuse کنید.

### ۴. Leak detection
یک interval بسازید که هر ۵ ثانیه renderer.info.memory را چک کند و اگر رشد کرد warning دهد.

## سخت

### ۵. Automatic disposal
یک Proxy یا wrapper بسازید که هر Object3D ساخته شده را track کند و scene unload همه را dispose کند.

### ۶. Texture atlas disposal
یک texture atlas بسازید که چند texture در یک فایل دارد — dispose آن باید همه را آزاد کند.

## خیلی سخت

### ۷. GPU memory profiler
یک tool بسازید که per-object GPU memory usage را تخمین بزند (geometry size + texture size).
