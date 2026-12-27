# تمرین‌های جلسهٔ ۱۰

## آسان

### ۱. Vector distance
فاصلهٔ بین دو Vec3 را بدون `distanceTo` بنویسید (دستی sqrt).

### ۲. Reflection vector
تابع `reflect(v, normal)` بنویسید: `v - 2 * dot(v,n) * n` — برای bounce/billiard physics.

## متوسط

### ۳. Rotation matrix composition
دو rotation پشت سر هم: `rotY(90°) * rotY(45°)` باید برابر `rotY(135°)` باشد. تست کنید.

### ۴. World→Local transform
با استفاده از `worldMatrix()` معکوس، یک point در world space را به local space تبدیل کنید. (راهنما: `Mat4` را inverse کنید یا از transpose برای rotation-only استفاده کنید.)

## سخت

### ۵. Look-at matrix
تابع `lookAt(eye, target, up)` بنویسید که rotation matrix ای بسازد که camera به target نگاه کند. ستون‌های matrix = right, up, -forward vectors.

### ۶. Euler to Quaternion (simplified)
برای rotation فقط حول Y، یک quaternion `(0, sin(θ/2), 0, cos(θ/2))` بسازید و آن را به matrix تبدیل کنید.

## خیلی سخت

### ۷. Full scene graph with matrix caching
کلاس `SceneNode` را طوری بهینه کنید که `worldMatrix()` فقط وقتی parent یا local تغییر کرد دوباره حساب شود. از `dirty` flag استفاده کنید.
