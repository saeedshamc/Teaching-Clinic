# جلسهٔ ۴ — سیستم‌های مختصات و Vectorها

## اهداف یادگیری
- درک coordinate systemهای مختلف (right vs left handed)
- Vector math: add, sub, scale, dot, cross, normalize
- چرا Three.js از −Z به عنوان forward استفاده می‌کند
- تبدیل بین coordinate conventions

## پیش‌نیازها
- جلسهٔ ۲ (اولین Three.js project)
- ریاضی پایه (مثلثات)

## مدت پیشنهادی
۱.۵ ساعت

## تئوری

### سیستم‌های مختصات

| سیستم | handedness | X | Y | Z/forward |
|---|---|---|---|---|
| Three.js / OpenGL | right | راست | بالا | −Z forward، +Z به سمت viewer |
| Unity | left | راست | بالا | +Z forward |
| Unreal | left | جلو | راست | Z-up |
| Blender | right | راست | جلو | Z-up |

**Right-handed:** X × Y = Z (قاعدهٔ دست راست)
**Left-handed:** X × Y = −Z یا قرارداد متفاوت

### Vectorها

Vector = جهت + طول (arrow در فضا). در 3D: `(x, y, z)`.

عملیات کلیدی:
- **Add**: جمع component-wise — برای جابه‌جایی، velocity
- **Sub**: جهت از A به B — برای look-at، direction
- **Dot**: `a·b = |a||b|cos(θ)` — برای angle، projection، "چقدر هم‌جهت"
- **Cross**: `a×b` — بردار عمود بر هر دو — برای normal، tangent
- **Normalize**: تقسیم بر length — برای direction خالص
- **Lerp**: interpolation خطی — برای animation

### چرا dot product مهم است؟

- `dot(a,b) > 0` → angle < 90° (رو به هم)
- `dot(a,b) = 0` → عمود
- `dot(a,b) < 0` → angle > 90° (رو به بیرون)
- Fresnel effect در shader از dot استفاده می‌کند

### چرا cross product مهم است؟

- `normal = edge1 × edge2` → normal vector برای face
- Tangent space برای normal mapping
- Torque در physics

## walkthrough کد

`src/vec3.ts` — کلاس `Vec3` کامل:
- Constructors و constants (UP, RIGHT, FORWARD)
- Arithmetic: add, sub, scale, neg
- Products: dot, cross
- Utilities: length, normalize, distanceTo, lerp
- Conversions: deg2rad, rad2deg
- Coordinate systems: COORDINATE_SYSTEMS، convertHandedness

## چیزی که باید «ببینی»

- Vector `(0,1,0)` همیشه «بالا» است در Three.js
- Camera در `(3, 2.5, 4)` به `(0,0.5,0)` نگاه می‌کند — forward vector ≈ normalize(target - position)
- اگر `cross(x, y)` را حساب کنی → `z` می‌شود (right-hand rule)

## «چه چیزی خراب می‌شود»

- **confusion بین left/right handed** — مدل import شده برعکس می‌شود؛ Z negate کن
- **normalize روی vector صفر** → NaN؛ چک `length() === 0`
- **dot product sign اشتباه** — فراموش کردن normalize اول
- **cross product ترتیب اشتباه** — `a×b ≠ b×a` (برعکس می‌شود)

## بهترین Practices و Checklist

- [ ] همیشه قبل از dot/cross normalize کن
- [ ] از constants استفاده کن (Vec3.UP نه new Vec3(0,1,0))
- [ ] برای direction از sub استفاده کن نه manual subtraction
- [ ] lerp برای interpolation، نه manual formula
- [ ] coordinate system را در header فایل مستند کن

## خلاصه

Vector = جهت + طول. Three.js right-handed با −Z forward. dot برای angle/projection، cross برای normal/tangent، normalize برای direction، lerp برای animation.

**جلسهٔ بعدی:** rendering-pipeline — vertex processing، rasterization، fragment processing
