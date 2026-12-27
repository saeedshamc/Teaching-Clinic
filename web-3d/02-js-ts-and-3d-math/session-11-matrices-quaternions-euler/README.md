# جلسهٔ ۱۱ — Matrixها، Quaternionها و Euler Angles

## اهداف یادگیری

- تفاوت Euler angles، matrices و quaternions را برای rotation درک کنید.
- Quaternion را از صفر پیاده کنید: fromAxisAngle، fromEuler، rotateVector، slerp.
- Gimbal lock را بشناسید و بفهمید چرا Three.js از quaternion استفاده می‌کند.
- Interpolation بین rotationها را با slerp انجام دهید.

## پیش‌نیازها

- جلسهٔ ۱۰ — vectors و transforms

## مدت پیشنهادی

۲ ساعت

## تئوری

### سه راه نمایش Rotation

| روش | مزیت | عیب |
|---|---|---|
| **Euler angles** | خوانا برای انسان (pitch/yaw/roll) | Gimbal lock، interpolation بد |
| **Matrix 3×3/4×4** | GPU-friendly، ترکیب آسان | ۹/۱۶ عدد، hard to interpolate |
| **Quaternion** | compact (۴ عدد)، slerp نرم، no gimbal lock | غیرشهودی، hard to debug |

### Gimbal Lock — مشکل Euler

وقتی pitch = ±90°، yaw و roll به هم قفل می‌شوند — یک degree of freedom از دست می‌رود. مثلاً:

```ts
// rotation با euler {x: 90°, y: 45°, z: 90°}
// yaw و roll هر دو همان محور را می‌چرخانند — یکی بی‌اثر است
```

### Quaternion — عدد جادویی

یک quaternion چهارتایی `(x, y, z, w)` است که axis-angle را encode می‌کند:

```
angle θ، axis â → q = (â·sin(θ/2), cos(θ/2))
```

چرا خوب است؟
- فقط ۴ عدد (matrix: ۹ یا ۱۶)
- `slerp` = rotation نرم روی کره
- ترکیب = یک multiply
- GPUها آن را دوست دارند

### Slerp — Smooth Rotation

```ts
const mid = Quaternion.slerp(q1, q2, 0.5); // 50% راه
```

برخلاف lerp روی euler (که gimbal lock دارد)، slerp همیشه کوتاه‌ترین مسیر روی کرهٔ rotation را می‌رود.

## کد مهم

### fromEuler — ترکیب سه quaternion

```ts
q = qx.multiply(qy).multiply(qz) // برای XYZ order
```

هر rotation حول یک axis به‌صورت quaternion، بعد multiply می‌شوند.

### rotateVector — چرخش vector

```ts
q * v * q⁻¹  // v را به‌صورت pure quaternion (x,y,z,0)
```

این فرمول core quaternion rotation است — در Three.js `applyQuaternion` همین را می‌کند.

### slerp — با dot product sign check

```ts
if (cosHalf < 0) { negate b; } // کوتاه‌ترین مسیر
```

بدون این check، quaternion از مسیر بلند می‌رود (مثلاً ۳۵۹° به‌جای ۱°).

## اشتباهات رایج

- ❌ استفاده از Euler برای interpolation — gimbal lock + مسیر عجیب.
- ❌ فراموش کردن normalize بعد از multiply — drift عددی.
- ❌degrees به‌جای radians — quaternion از radians استفاده می‌کند.
- ❌ مقایسهٔ مستقیم quaternionها — `q` و `-q` همان rotation هستند!

## نکات Debug

- `q.toEuler()` برای دیدن rotation به‌صورت خوانا.
- `q.length()` باید ~۱ باشد — اگر نباشد normalize کنید.
- `hasGimbalLock(euler)` برای تشخیص مشکل.

## Design Notes

در Three.js، `object.rotation` (Euler) برای convenience است ولی `object.quaternion` برای interpolation واقعی استفاده می‌شود. برای camera rig یا character animation، همیشه quaternion.

## جمع‌بندی

- Quaternion = rotation compact بدون gimbal lock.
- `slerp` برای interpolation نرم بین rotationها.
- Three.js هر دو را دارد — quaternion برای math، euler برای UI.

## جلسهٔ بعد

جلسهٔ ۱۲ — Interpolation و Easing functions.

## لینک‌های مرتبط

- جلسهٔ ۱۰ — vectors و transforms (پایهٔ quaternion)
- جلسهٔ ۹۵ — camera path animation (استفاده از slerp)
- جلسهٔ ۹۱ — animation mixer (quaternion tracks)
