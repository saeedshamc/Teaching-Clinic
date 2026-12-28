# تمرین‌های جلسهٔ ۲۹

## آسان

### ۱. Material comparison
۸ preset مختلف را در یک grid بچینید — روی هر کدام کلیک کنید تا cycle شوند.

### ۲. Env map toggle
`scene.environment` را on/off کنید — تفاوت reflections را ببینید.

## متوسط

### ۳. Custom PBR material
یک material بسازید که metalness=0.5، roughness=0.1، clearcoat=0.8 داشته باشد — "brushed metal with lacquer".

### ۴. Sheen fabric
یک sphere با sheen=1 و sheenColor صورتی بسازید — باید مثل velvet به نظر برسد.

## سخت

### ۵. HDRI loader
یک .hdr file لود کنید و به‌عنوان environment استفاده کنید.

### ۶. Material morphing
دو material را با lerp بین parameterها blend کنید (نه color فقط — roughness/metalness هم).

## خیلی سخت

### ۷. Custom BRDF
یک shader بنویسید که یک simplified BRDF (مثلاً Cook-Torrance) پیاده کند.
