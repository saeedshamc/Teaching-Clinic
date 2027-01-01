# تمرین‌های جلسهٔ ۱۲۴

## آسان

### ۱. Geometry size
یک box با 24 vertex و 8 attribute — چند byte است؟

### ۲. Texture size
یک 512×512 RGBA8 texture بدون mipmap — چند byte؟

## متوسط

### ۳. PBR memory
یک PBR material با 3 texture (albedo, normal, ORM) هر کدام 1024² RGBA8 با mipmap — کل چقدر؟

### ۴. Budget check
یک scene با 100MB geometry و 300MB texture — آیا در budget موبایل (64MB total) می‌گنجد؟

## سخت

### ۵. Compression savings
یک texture 2048² RGBA8 را به ASTC تبدیل کنید — چقدر صرفه‌جویی می‌شود؟

### ۶. Mipmap cost
یک texture 4K با و بدون mipmap — تفاوت چقدر است؟

## خیلی سخت

### ۷. Memory profiler
یک class بنویسید که `renderer.info.memory` را track کند و leak detection انجام دهد.

### ۸. Atlas packing
یک atlas packer بنویسید که textureها را در یک 2048² atlas بچیند — با padding برای mipmap.
