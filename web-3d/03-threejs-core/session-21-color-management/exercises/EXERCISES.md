# تمرین‌های جلسهٔ ۲۱

## آسان

### ۱. Exposure slider
یک range input اضافه کنید که `toneMappingExposure` را 0.5 تا 2 تغییر دهد.

### ۲. Color picker
یک `<input type="color">` اضافه کنید که color یک sphere را real-time تغییر دهد.

## متوسط

### ۳. HDR gradient
یک gradient texture بسازید که مقادیر >1 داشته باشد (HDR) — ببینید چطور tone mapping آن را handle می‌کند.

### ۴. Color temperature presets
سه preset بسازید: warm (golden hour)، neutral (noon)، cool (moonlight) — light color و intensity را تنظیم کنید.

## سخت

### ۵. Custom tone mapping curve
یک fragment shader بنویسید که یک custom tone mapping curve (مثلاً filmic approximation) اعمال کند.

### ۶. Color grading post-process
یک fullscreen quad بسازید که color grading (lift/gamma/gain) روی render اعمال کند.

## خیلی سخت

### ۷. Color space audit
یک script بنویسید که همهٔ textures و materials را traverse کند و بررسی کند آیا `colorSpace` درست تنظیم شده.
