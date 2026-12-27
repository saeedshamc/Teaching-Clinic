# جلسهٔ ۱۰ — Vector Math، Coordinate Spaces و Transformها

## اهداف یادگیری

- عملیات vector (add، dot، cross، normalize، lerp) را از صفر پیاده کنید.
- ماتریس ۴×۴ و ترکیب transformها (T·R·S) را درک کنید.
- سلسله‌مراتب scene graph و local→world transform را بفهمید.
- مختصات Five coordinate spaces را بشناسید.

## پیش‌نیازها

- جلسهٔ ۴ — سیستم‌های مختصات پایه
- جلسهٔ ۶ — دوربین‌ها و پروجکشن

## مدت پیشنهادی

۲ ساعت

## تئوری

### Vector Operations — چرا مهم‌اند

| عملیات | کاربرد در ۳D |
|---|---|
| `dot` | زاویه بین دو vector، projection، Fresnel |
| `cross` | normal vector، tangent، چپ/راست |
| `normalize` | direction vectors — بدون آن طول در محاسبات می‌لاید |
| `lerp` | interpolation — حرکت، رنگ، camera path |

### ترتیب Transform — T·R·S

```ts
matrix = Translation * Rotation * Scale
```

اول scale، بعد rotation، بعد translation. اگر ترتیب را عوض کنید، object به‌جای چرخش دور خودش، دور origin می‌چرخد — رایج‌ترین باگ در Three.js.

### Scene Graph و Hierarchy

```
Scene (root)
├── Car (position: 0,0,0)
│   ├── Body (local offset)
│   └── Wheel_FL (local offset) → child of Body?
│       └── Tire (child of Wheel)
```

هر node یک local transform دارد. World position = parent.worldMatrix × localMatrix — بازگشتی تا root.

### Coordinate Spaces

```
LOCAL → WORLD → VIEW → CLIP → SCREEN
(object)  (scene)  (camera)  (NDC)  (pixels)
```

- **Local:** نسبت به خود object — "دکمهٔ فرمان ۱۰cm جلوتر"
- **World:** نسبت به scene — "ماشین در x=5 است"
- **View:** نسبت به camera — "دکمه جلوی دوربین است"
- **Clip/NDC:** بعد از projection — "در frustum است؟"
- **Screen:** pixel coordinates — "برای raycasting"

## کد مهم

### Vec3.normalize با guard

```ts
const len = this.length();
return len < 1e-12 ? new Vec3(0, 0, 0) : Vec3.scale(this, 1 / len);
```

بدون guard، normalize کردن vector صفر → NaN که همه‌چیز را خراب می‌کند.

### Mat4multiply — column-major

```ts
out[c * 4 + r] = a[r] * b[c*4] + a[4+r] * b[c*4+1] + ...
```

WebGL/Three.js از column-major استفاده می‌کنند (برعکس ریاضیات row-major). ترتیب را اشتباه نگیرید.

### SceneNode.localToWorld

```ts
worldMatrix() { return parent ? parent.worldMatrix().multiply(local) : local; }
```

هر بار world matrix را از نو حساب می‌کند — در Three.js واقعی، `updateMatrixWorld()` فقط وقتی لازم باشد.

## اشتباهات رایج

- ❌ normalize نکردن direction vector قبل از استفاده.
- ❌ ترتیب اشتباه T·R·S — چرخش دور origin به‌جای دور object.
- ❌ فراموش کردن parent در hierarchy — local position را world فرض کردن.
- ❌ استفاده از degrees به‌جای radians در rotation.

## نکات Debug

- `AxesHelper` در Three.js — visual debug برای local axes.
- `console.log(obj.matrixWorld.elements)` — ۱۶ عدد را بخوانید.
- `localToWorld(new Vec3(0,0,0))` — بهترین راه یافتن world position.

## Design Notes

درک coordinate spaces تفاوت بین "جلو بردن mesh" و "جلو بردن در جهت نگاه" را مشخص می‌کند. برای camera-relative movement (مثل FPS controls)، باید world direction را به local space تبدیل کنید.

## جمع‌بندی

- Vector ops پایه‌ای برای همهٔ ۳D هستند.
- T·R·S ترتیب درست است — اول scale، آخر translation.
- Scene graph = درختی از local transforms که به world تبدیل می‌شوند.

## جلسهٔ بعد

جلسهٔ ۱۱ — Matrixها، Quaternionها و Euler angles.

## لینک‌های مرتبط

- جلسهٔ ۴ — coordinate systems پایه
- جلسهٔ ۶ — دوربین‌ها و پروجکشن (view/projection matrices)
- جلسهٔ ۱۸ — transformations در Three.js (فاز ۲)
