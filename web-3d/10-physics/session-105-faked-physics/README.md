# جلسهٔ ۱۰۵ — Faked Physics

## اهداف

- Spring-damper برای motion طبیعی UI.
- Squash & stretch برای impact response.
- Verlet integration برای rope/chain.
- Fake gravity برای confetti/effects.
- Lag-follow و camera shake.

## پیش‌نیاز

جلسهٔ ۱۰۱ (physics-intro)

## مدت

۱ ساعت

## تئوری

### چرا Fake Physics؟

برای بیشتر افکت‌های UI و juice در 3D لازم نیست موتور فیزیک واقعی داشته باشید:

- **سریع**: ده‌ها بار ارزان‌تر از Rapier/cannon.
- **قابل پیش‌بینی**: نتیجه دقیقاً همان است که طراحی کردید.
- **بدون edge case**: هیچ tunneling یا instability.

### Spring-Damper

معادلهٔ حرکت damped harmonic oscillator:

```
F = -k(x - target) - c·v
```

- `k` (stiffness): بالا = سریع و تند.
- `c` (damping): بالا = بدون bounce، پایین = پرشی.

این همان چیزی است که در R3F برای camera follow، UI transitions و «juice» استفاده می‌شود.

### Verlet Integration

به‌جای ذخیرهٔ velocity، vị trí قبلی را نگه می‌داریم:

```
vel = (pos - prevPos) * damping
prevPos = pos
pos += vel + gravity * dt²
```

مزیت: constraint solving خیلی ساده است (فقط فاصله را اصلاح کن). عالی برای rope، cloth، chain.

### Squash & Stretch

```
scaleY: فنر به ۱ برمی‌گردد با overshoot
scaleX: 1/scaleY (حفظ حجم تقریبی)
```

### Lag-Follow

```
pos += (target - pos) * (1 - (1 - lerp)^dt)
```

حرکت soft و «alien» — برای camera smoothing.

###

| نیاز | راه‌حل |
|---|---|
| UI feel, transitions | fake physics ✅ |
| Rope, chain, cloth | verlet ✅ |
| Character movement | character controller |
| Rigid body collisions | Rapier/cannon |
| Destruction, stacking | physics engine |

## کد مهم

```ts
// Spring برای هر چیزی که «نرم» باید حرکت کند
const camSpring = createSpring(0, 170, 26);
camSpring.target = mouseY;
stepSpring(camSpring, dt);
camera.position.y = camSpring.value;

// Verlet برای cable
const rope = Array.from({length: 20}, (_, i) => createVerletPoint(0, i*10));
rope[0].pinned = true;
// هر فریم: stepVerletPoint + verletChain
```

## اشتباهات رایج

- ❌ spring با damping=0 → نوسان ابدی.
- ❌ stiffness خیلی بالا → instability در semi-implicit Euler.
- ❌ verlet بدون iterations کافی → rope کش‌آمده.
- ❌ استفاده از fake physics برای collision واقعی →.objects رد می‌شوند.
- ❌ فراموش کردن dt → حرکت وابسته به frame rate.

## Design Notes

- `dt²` در verlet → gravity را درست scale می‌کند.
- damping < 1 در verlet → انرژی از بین می‌رود.
- iterations در verletChain → دقت vs سرعت.
- squash compensation → حس « cartoon physics».

## جمع‌بندی

- Spring-damper = universal UI motion.
- Verlet = cheap constraints.
- Squash & stretch = impact juice.
- Fake physics برای feel، engine برای reality.
- dt همیشه باید درست باشد.

## جلسهٔ بعد

فاز ۸ تمام شد! فاز ۹ — Design & UX for 3D.

## لینک‌ها

- جلسهٔ ۱۰۱ — physics-intro
- جلسهٔ ۱۰۳ — character-controllers
- جلسهٔ ۹۶ — springs (animation)
