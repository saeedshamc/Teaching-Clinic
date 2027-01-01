# تمرین‌های جلسهٔ ۱۲۷

## آسان

### ۱. Tier settings
هر tier چه pixelRatio دارد؟ کدام بیشترین features را دارد؟

### ۲. Dynamic resolution
`DynamicResolution` را با frameTime=20ms برای ۱۰۰ frame اجرا کنید — scale چقدر می‌شود؟

## متوسط

### ۳. Quality downgrade
`QualityManager` را با 30 frame بد (25ms) اجرا کنید — چه tier می‌شود؟

### ۴. Quality upgrade
بعد از downgrade، 130 frame خوب (10ms) اجرا کنید — برمی‌گردد؟

## سخت

### ۵. Oscillation test
یک sequence که بین خوب و بد می‌پرد بسازید — آیا tier oscillate می‌کند؟

### ۶. Custom tier
یک tier جدید 'potato' با pixelRatio=0.25 اضافه کنید — settings آن چیست؟

## خیلی سخت

### ۷. Adaptive LOD
یک system بنویسید که LOD distances را بر اساس quality tier تنظیم کند.

### ۸. Thermal throttling
یک system طراحی کنید که thermal state مرورگر را monitor کند و quality را کاهش دهد.
