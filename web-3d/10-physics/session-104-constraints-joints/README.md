# جلسهٔ ۱۰۴ — Constraints & Joints

## اهداف

- مفاهیم constraint solving (sequential impulses).
- Distance joint، hinge joint، spring joint، fixed joint.
- JointSolver با چند iteration.
- تفاوت position-level و force-level solve.

## پیش‌نیاز

جلسهٔ ۱۰۱ (physics-intro)، جلسهٔ ۱۰۲ (colliders-events)

## مدت

۱٫۵ ساعت

## تئوری

### Constraint چیست؟

Constraint یک **قانون** است که باید در هر فریم برقرار بماند:

- Distance: «فاصلهٔ دو نقطه = L»
- Hinge: «دو نقطه روی هم + چرخش آزاد حول محور»
- Spring: «نیروی F = -kx - cv»
- Fixed: «دو body کاملاً به هم جوش خورده‌اند»

### Sequential Impulse

به‌جای حل دقیق (گران و پیچیده)، هر constraint را **تقریباً** و چند بار تکرار می‌کنیم:

```
for iter in 0..N:
  for joint in joints:
    solve(joint)   // هر بار خطای کمتر
```

این همان روشی است که Box2D، Bullet و Rapier استفاده می‌کنند.

### Position vs Velocity Level

| Level | چه چیزی | چه زمانی |
|---|---|---|
| Position | جابه‌جایی مستقیم position برای بستن خطا | بعد از integration |
| Velocity | تغییر velocity برای جلوگیری از خطای آینده | قبل/بعد از integration |
| Force | اعمال force/impulse به velocity | قبل از integration |

- **Distance/Hinge/Fixed** → position + velocity level
- **Spring** → force level (F = -kx - cv)

### فرمول Distance Joint

```
wa = posA + anchorA,  wb = posB + anchorB
delta = wb - wa,  dist = |delta|
error = dist - restLength
n = delta / dist

corr = n * (error / totalInvMass) * stiffness
posA += corr * invMassA     // A به سمت B
posB -= corr * invMassB     // B به سمت A
```

### Spring Joint

```
extension = dist - restLength
relVel = velB - velA
force = -k*extension - c*relVel·n
velA -= force * dt * invMassA
velB += force * dt * invMassB
```

### Inverse Mass

`inverseMass = 1/mass` — برای bodyهای static `inverseMass = 0` یعنی در solve هیچ جابه‌جایی نمی‌کنند ولی بقیه را تحت تأثیر قرار می‌دهند.

## کد مهم

```ts
const solver = new JointSolver();
solver.iterations = 4;
solver.add(createDistanceJoint('rope', a, b, vec3(), vec3(), 2));
solver.add(createHingeJoint('door', door, frame, pivot, vec3(0,1,0)));

// هر فریم:
solver.applyForces(dt);   // spring forces
integrateBodies(dt);
solver.solvePositions();  // constraint projection
```

## اشتباهات رایج

- ❌ iterations کم → joint شل و کش‌آمده.
- ❌ spring با k خیلی بزرگ → ناپایداری (explosion).
- ❌ فراموش کردن inverseMass → bodyهای سنگین مثل سبک‌ها حرکت می‌کنند.
- ❌ sign اشتباه در correction → joint به‌جای جمع‌کردن، باز می‌کند.
- ❌ solve spring در position level →  be force-based.

## Design Notes

- iterations بیشتر = دقیق‌تر ولی گران‌تر.
- stiffness < 1 = joint نرم (rope-like).
- damping در spring = جلوگیری از oscillation ابدی.
- anchor offsets = joint نه روی مرکز body بلکه روی نقطهٔ مشخص.

## جمع‌بندی

- Constraint = قانون برای برقراری.
- Sequential impulse =approximately solve با تکرار.
- Position vs force level = دو رویکرد.
- inverseMass = توزیع correction بر اساس جرم.
- ۴ نوع joint اصلی: distance, hinge, spring, fixed.

## جلسهٔ بعد

جلسهٔ ۱۰۵ — Faked Physics (انیمیشن‌های فیزیکی ارزان).

## لینک‌ها

- جلسهٔ ۱۰۱ — physics-intro
- جلسهٔ ۱۰۲ — colliders-events
- جلسهٔ ۱۰۳ — character-controllers
