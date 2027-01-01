# جلسهٔ ۱۰۳ — Character Controllers

## اهداف

- Kinematic character controller (نه rigid body).
- حرکت، پرش با coyote time و jump buffer.
- Ground detection و slope handling.
- گام‌برداشتن روی پله‌های کوتاه (step-up).

## پیش‌نیاز

جلسهٔ ۱۰۱ (physics-intro)، جلسهٔ ۱۰۲ (colliders-events)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Kinematic؟

Character controller یک **kinematic body** است: ما موقعیتش را خودمان حساب می‌کنیم (به‌جای شبیه‌سازی نیرویی)، ولی با colliderهای static/environment تصادم می‌گیرد. این کنترل کامل روی feel بازی را می‌دهد — Unlike rigid body که فیزیک می‌کند.

### State Machine حرکت

```
         jump
    ┌─────────────┐
    ▼             │
 GROUNDED ──walk off──▶ AIRBORNE ──land──▶ GROUNDED
    ▲                                   │
    └──────── coyote time ──────────────┘
```

- **Coyote time** (~120ms): بعد از ترک لبه هنوز می‌توانی بپر بampus — feel منصفانه.
- **Jump buffer** (~150ms): فشردن jump کمی قبل از فرود، هنگام فرود پرش می‌کند.

### Capsule Collider

شخصیت با capsule (استوانه + دو نیم‌کره) تقریب زده می‌شود چون:
- دور گوشه‌ها می‌لغزد (برخلاف AABB که گیر می‌کند)
- ارزان‌تر از mesh collider
- با `radius` و `height` پارامتری است

### Axis-by-Axis Resolution

حرکت را به سه محور جدا حل می‌کنیم:

```ts
moveAxis('x', velocity.x * dt);  // لغزش روی دیوار
moveAxis('z', velocity.z * dt);
moveAxis('y', velocity.y * dt);  // ground detection اینجا
```

این روش از «گیر کردن در گوشه» جلوگیری می‌کند — مثل بازی‌های واقعی.

### Contact Margin

برای پایداری تماس با زمین، detection را تا `radius + skin + margin` باز می‌گذاریم ولی resolve را تا `radius + skin` انجام می‌دهیم. بدون این، در حالت تعادل دقیقاً روی مرز، hit هر فریم فلیکر می‌کند.

### Slope Angle

```
angle = acos(groundNormal.y)
walkable = angle <= maxSlopeAngle  // پیش‌فرض 45°
```

سرازیرهای تندتر از حد = دیوار.

## کد مهم

```ts
// کنترلر کامل — هر فریم صدا زده می‌شود
cc.update(dt, { moveX, moveZ, run, jump }, cameraYaw);

// State برای انیمیشن/UI
cc.state.grounded   // bool
cc.state.isOnSlope  // bool
cc.state.slopeAngle // radians
```

## اشتباهات رایج

- ❌ استفاده از rigid body برای کاراکتر → فیزیک کنترل را از تو می‌گیرد.
- ❌ بدون coyote time → پرش بی‌انصافانه.
- ❌ بدون jump buffer → پرش بی‌پاسخ.
- ❌ resolve هم‌زمان همهٔ محورها → گیر کردن در گوشه.
- ❌ step-up روی همهٔ موانع → دیوارهای بلند هم رد می‌شوند.

## Design Notes

- run/walk speed جدا → حس کنترل.
- gravity بالاتر هنگام سقوط (×1.4) → land سریع‌تر، حس وزین.
- skin width → جلوگیری از jitter در تماس.
- `snapToGround` → صاف‌ماندن روی زمین ناهموار.

## جمع‌بندی

- Character controller = kinematic + collision resolution.
- Coyote + buffer = game feel.
- Axis-separated movement = no corner snags.
- Contact margin = stable grounding.
- Slope limit = دیوارهای نامرتب.

## جلسهٔ بعد

جلسهٔ ۱۰۴ — Constraints & Joints.

## لینک‌ها

- جلسهٔ ۱۰۱ — physics-intro
- جلسهٔ ۱۰۲ — colliders-events
- جلسهٔ ۹۸ — gestures-drag
