# تمرین‌ها — جلسهٔ ۴

## آسان

1. یک `Vec3.angleTo(other)` متد اضافه کن که angle بین دو vector را برگرداند (با dot product).
2. `Vec3.reflect(normal)` متد اضافه کن که reflection vector را حساب کند.
3. برای `COORDINATE_SYSTEMS` یک `blender` entry اضافه کن (right-handed, Z-up).

## متوسط

4. یک `projectOnto(v, onto)` متد بنویس که projection یک vector روی دیگری را برگرداند.
5. `slerp` (spherical linear interpolation) برای vectorهای normalized بنویس.
6. یک `lookAt(eye, target, up)` تابع بنویس که rotation matrix یا quaternion برگرداند.

## سخت

7. یک `Basis` کلاس بساز که three orthogonal vectors (right, up, forward) را نگه دارد و `toMatrix()` برگرداند.
8. برای dot product یک numerical stability improvement اضافه کن که وقتی vectors almost parallel هستند precision حفظ کند.
9. یک `CoordinateTransformer` بساز که vector را بین Three.js ↔ Unity ↔ Blender تبدیل کند.
