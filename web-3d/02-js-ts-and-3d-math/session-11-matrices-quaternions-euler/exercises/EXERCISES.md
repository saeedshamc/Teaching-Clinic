# تمرین‌های جلسهٔ ۱۱

## آسان

### ۱. Quaternion length
یک تست بنویسید که `Quaternion.multiply` دو quaternion normalize‌شده، normalize باقی بماند.

### ۲. Inverse rotation
`q.conjugate()` را برای quaternion normalize‌شده به‌عنوان inverse استفاده کنید. تابع `invertRotation(v, q)` بنویسید که vector را با inverse بچرخاند.

## متوسط

### ۳. Euler composition order
سه rotation پشت سر هم با order های مختلف (XYZ vs ZYX) اعمال کنید و نتیجه را مقایسه کنید — چرا فرق می‌کنند؟

### ۴. Quaternion from matrix
تابع `fromMatrix(m: number[])` بنویسید که از rotation matrix (۴×۴) quaternion استخراج کند.

## سخت

### ۵. Nlerp (normalized lerp)
یک جایگزین ساده برای slerp بنویسید: `lerp` معمولی + normalize. برای چه مواردی کافی است و چه زمانی slerp لازم است؟

### ۶. Gimbal lock workaround
تابع `safeEulerToQuaternion(euler)` بنویسید که اگر gimbal lock تشخیص داد، از quaternion مستقیم استفاده کند به‌جای conversion به euler.

## خیلی سخت

### ۷. Quaternion squad (spherical cubic)
برای smooth curve بین چند quaternion (مثلاً camera path)، `squad` پیاده کنید: با Catmull-Rom spline در quaternion space.
