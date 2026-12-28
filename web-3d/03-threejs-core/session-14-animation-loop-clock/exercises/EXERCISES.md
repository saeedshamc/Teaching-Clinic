# تمرین‌های جلسهٔ ۱۴

## آسان

### ۱. FPS display
یک div اضافه کنید که هر ثانیه `clock.averageFPS` را نشان دهد.

### ۲. Slow motion
کلید `S` برای timeScale=0.5 (delta را نصف کنید).

## متوسط

### ۳. Pause on blur
وقتی window blur شد animation را pause کنید (`visibilitychange` event).

### ۴. Multiple objects
۵ object مختلف با speedهای متفاوت بچرخانید — همه با همان delta.

## سخت

### ۵. Spiral of death detector
اگر fixed.update پیوسته maxSteps برگرداند، warning چاپ کنید.

### ۶. Interpolation between physics steps
position را بین آخرین دو fixed step interpolate کنید (render smoothing).

## خیلی سخت

### ۷. Variable timestep physics
به‌جای fixed، از Verlet integration با delta واقعی استفاده کنید — برای objectهای ساده کافی است.
