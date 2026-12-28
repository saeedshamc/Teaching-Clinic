# تمرین‌های جلسهٔ ۱۶

## آسان

### ۱. Material switcher
یک sphere بسازید که با کلید 1-9 بین materialها سوییچ کند.

### ۲. Emissive pulse
یک material با emissive داشته باشید که intensity آن با sin(time) نوسان کند.

## متوسط

### ۳. Roughness/metalness sliders
دو range input اضافه کنید که roughness و metalness را real-time تغییر دهند.

### ۴. Transparent sorting
سه sphere شفاف با opacity های مختلف بچینید — ترتیب render را بررسی کنید.

## سخت

### ۵. Custom shader chunk
از `onBeforeCompile` برای اضافه کردن fresnel effect به MeshStandardMaterial استفاده کنید.

### ۶. Material cloning
دو mesh با یک material بسازید، یکی را clone کنید و color را عوض کنید — original باید بدون تغییر بماند.

## خیلی سخت

### ۷. Material presets library
یک `MaterialLibrary` بسازید که presetهای نام‌گذاری‌شده (metal، plastic، glass، rubber) با مقادیر درست PBR داشته باشد.
