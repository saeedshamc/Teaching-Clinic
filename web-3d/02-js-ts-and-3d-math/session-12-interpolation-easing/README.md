# جلسهٔ ۱۲ — Interpolation و Easing Functions

## اهداف یادیری

- توابع interpolation پایه (`lerp`، `inverseLerp`، `remap`، `smoothstep`) را پیاده کنید.
- easing functionهای رایج (linear تا bounce/elastic) را بشناسید و استفاده کنید.
- spring physics برای motion طبیعی پیاده کنید.
- الگوی animation frame-based را با `requestAnimationFrame` درک کنید.

## پیش‌نیازها

- جلسهٔ ۸ — render loop و delta time
- جلسهٔ ۱۰ — vectors

## مدت پیشنهادی

۱٫۵ ساعت

## تئوری

### چرا Easing مهم است

انیمیشن linear (سرعت ثابت) رباتیک به نظر می‌رسد. Motion طبیعی:
- **شروع و پایان نرم** (ease-in-out)
- **شتاب و ترمز** (ease-in، ease-out)
- **over/undershoot** برای حس playful (back، elastic، bounce)

### نقشهٔ Easingها

| خانواده | حس | مثال استفاده |
|---|---|---|
| Quad/Cubic | ملایم، عمومی | UI transitions |
| Sine | نرم‌ترین | camera moves |
| Expo | dramatic، سریع | reveals، transitions |
| Back | overshoot | playful UI، notifications |
| Elastic | springy، bouncy | badges، emphasis |
| Bounce | playful | game elements |

### Spring Physics — جایگزین ریاضی برای easing

به‌جای function-based animation، spring یک stateful simulation است:

```
force = -stiffness × (position - target)
acceleration = (force - damping × velocity) / mass
```

مزیت: اگر target وسط راه عوض شود، spring به‌طور طبیعی adapt می‌شود — بدون stutter.

## کد مهم

### lerp — پایهٔ همه‌چیز

```ts
a + (b - a) * t  // t=0 → a, t=1 → b
```

همهٔ easingها روی این سوار هستند: `lerp(from, to, easing(t))`.

### smoothstep — seamless transitions

```ts
x²(3-2x)  // derivative = 0 at endpoints → بدون jerk
```

### Spring.update — semi-implicit Euler

```ts
velocity += acceleration * dt;
position += velocity * dt;
```

semi-implicit (velocity اول) پایدارتر از explicit است.

## اشتباهات رایج

- ❌ استفاده از `t` بدون clamp — easing functions ممکن است >1 یا <0 بدهند.
- ❌ فراموش کردن frame-rate independence در animation — `dt` را استفاده کنید.
- ❌ استفاده از easing برای همه‌چیز — برای camera path، sine smoother است.
- ❌ spring با stiffness خیلی بالا → oscillation، damping خیلی پایین → bounce دائمی.

## نکات Debug

- `spring.isSettled` برای تشخیص اتمام انیمیشن.
- `easing.easeInOutCubic` را برای اکثر transitionها امتحان کنید — almost always right.
- در GSAP (فاز ۹)، `gsap.to()` همین easingها را دارد.

## Design Notes

برای ۳D website، motion design تفاوت بین "خوب" و "عالی" است. یک fade-in با easeInOutQuart حس premium می‌دهد. یک spring روی hover حس playful.

## جمع‌بندی

- `lerp` پایه است، easing روی آن سوار می‌شود.
- Spring برای interactive، easing برای scripted.
- `clamp01` همیشه — از NaN و overflow جلوگیری کنید.

## این فاز (۱) تمام شد ✅

## لینک‌های مرتبط

- جلسهٔ ۸ — render loop (delta time)
- جلسهٔ ۹۱ — animation mixer ( skeletal animation)
- جلسهٔ ۹۳ — GSAP timelines
- جلسهٔ ۹۶ — springs و physics-based motion
