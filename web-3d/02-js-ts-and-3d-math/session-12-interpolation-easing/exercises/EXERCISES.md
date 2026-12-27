# تمرین‌های جلسهٔ ۱۲

## آسان

### ۱. Color lerp
تابع `lerpColor(c1, c2, t)` بنویسید که دو hex color را interpolate کند (مثلاً `#ff0000` → `#0000ff`).

### ۲. Ping-pong animation
تابع `pingPong(t, duration)` بنویسید که t را به‌صورت 0→1→0 نوسان دهد.

## متوسط

### ۳. Custom easing curve
یک easing function بسازید که با Catmull-Rom spline از نقاط کنترل عبور کند. نقاط: `(0,0)`, `(0.25,0.1)`, `(0.75,0.9)`, `(1,1)`.

### ۴. Spring array
`Spring` را طوری گسترش دهید که برای Vec3 کار کند (هر component یک spring مستقل، یا یک vector spring با mass متفاوت).

## سخت

### ۵. Timeline system
یک mini-timeline بسازید: چند animation با duration و delay، با easing جداگانه. `Timeline.play()` همه را sync اجرا کند.

### ۶. Scroll-driven progress
تابع `scrollProgress(scrollY, elementTop, elementHeight, viewportHeight)` بنویسید که 0→1 progress بدهد وقتی element در viewport اسکرول می‌شود.

## خیلی سخت

### ۷. Physics-based camera
یک camera controller بسازید که با spring به سمت target نگاه کند — وقتی target جابه‌جا شود، camera با momentum طبیعی تعقیب کند (مثل OrbitControls smooth).
