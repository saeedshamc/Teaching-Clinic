# تمرین‌های جلسهٔ ۱۳

## آسان

### ۱. Change camera type
`main.ts` را طوری تغییر دهید که با کلید `C` بین Perspective و Orthographic سوییچ کند.

### ۲. Add second cube
یک cube دوم با رنگ متفاوت و material متفاوت اضافه کنید.

## متوسط

### ۳. Camera orbit
camera را در animation loop به‌آرامی حول origin بچرخانید (yaw increasing).

### ۴. Fog density
fog near/far را طوری تنظیم کنید که cube در distance محو شود ولی ground plane دیده شود.

## سخت

### ۵. Shadow tuning
`shadow.camera.left/right/top/bottom` و `shadow.bias` را طوری تنظیم کنید که shadow نرم و بدون acne باشد.

### ۶. Responsive FOV
camera fov را بر اساس aspect ratio تنظیم کنید تا در mobile object بیش از حد کوچک نشود.

## خیلی سخت

### ۷. Scene graph inspector
یک overlay HTML بسازید که هر ۵۰۰ms `scene.children` را لیست کند: نام، type، position.
