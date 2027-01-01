# راه‌حل تمرین‌های جلسهٔ ۱۰۳

## ۱. Forward movement

```ts
const cc = new CharacterController([floor]);
cc.update(dt, { moveX: keys.d - keys.a, moveZ: keys.s - keys.w, run: false, jump: false }, yaw);
```

## ۲. Jump

```ts
if (input.jump && cc.state.grounded) {
  cc.state.velocity.y = cfg.jumpVelocity;
}
// gravity هر فریم
cc.state.velocity.y -= cfg.gravity * dt;
```

## ۳. Coyote + buffer

```ts
// در update:
s.coyoteTime = s.grounded ? 0.12 : Math.max(0, s.coyoteTime - dt);
s.jumpBuffer = input.jump ? 0.15 : Math.max(0, s.jumpBuffer - dt);
if (s.jumpBuffer > 0 && (s.grounded || s.coyoteTime > 0)) { jump(); }
```

## ۴. Wall collision

```ts
// axis-separated move — دیوار فقط axis مربوطه را block می‌کند
moveAxis('z', vel.z * dt); // کاراکتر روی x می‌تواند بلغزد
```

## ۵. Step-up

```ts
// قبل از block، چک کن آیا ledge <= stepHeight است
// اگر بله: y را stepHeight بالا ببر و دوباره تست کن
```

## ۶. Slopes

```ts
const angle = Math.acos(clamp(normal.y, -1, 1));
if (angle <= cfg.maxSlopeAngle) { /* walkable */ }
else { /* wall — zero velocity into slope */ }
```

## ۷. Camera-relative

```ts
const forward = vec3(-Math.sin(yaw), 0, -Math.cos(yaw));
const right = vec3(Math.cos(yaw), 0, -Math.sin(yaw));
const wishDir = normalize(add(scale(right, moveX), scale(forward, -moveZ)));
```

## ۸. Slope slide

```ts
// velocity را روی صفحهٔ زمین project کن
const vn = dot(velocity, groundNormal);
const slideVel = sub(velocity, scale(groundNormal, vn));
// slideVel روی سرازیر می‌لغزد
```
