# جلسهٔ ۱۸ — Transformations: position، rotation، scale و Matrix Updates

## اهداف

- `position`، `rotation` (Euler)، `quaternion` و `scale` را کنترل کنید.
- Local vs World transforms را درک کنید.
- Matrix update lifecycle را بفهمید.
- Spherical coordinates و direction vectors را به‌کار ببرید.

## پیش‌نیاز

جلسهٔ ۱۷، جلسهٔ ۱۱ (quaternions)

## مدت

۱٫۵ ساعت

## تئوری

### سه Property اصلی

```ts
obj.position  // Vector3 — local position
obj.rotation  // Euler — local rotation (XYZ order)
obj.scale     // Vector3 — local scale
```

همه relative به parent هستند. World transform = parent.matrixWorld × local matrix.

### position vs rotation order

`matrix = T × R × S` — Three.js این را manage می‌کند. شما فقط propertyها را set کنید.

### Quaternion vs Euler

```ts
obj.rotation.set(x, y, z)  // خوانا ولی gimbal lock
obj.quaternion.set(...)    // interpolation امن
```

برای animation بین دو rotation → quaternion.slerp.

### Direction Vectors

```ts
getForward(obj)  // کجا نگاه می‌کند
getRight(obj)    // سمت راست
getUp(obj)       // بالا
```

این‌ها در world space برمی‌گردند — برای movement code ضروری.

## کد مهم

### moveTowards — smooth position

```ts
const diff = target.clone().sub(obj.position);
const dist = diff.length();
obj.position.addScaledVector(diff.normalize(), Math.min(maxDelta, dist));
```

### lookAt2D — simple yaw

```ts
obj.rotation.y = Math.atan2(dx, dz);
```

### orbit — circular motion

```ts
obj.position.set(
  center.x + Math.cos(angle) * radius,
  center.y + height,
  center.z + Math.sin(angle) * radius
);
```

## اشتباهات رایج

- ❌ استفاده از `obj.rotation` برای interpolation — gimbal lock.
- ❌ فراموش `updateMatrixWorld()` بعد از تغییر position در همان frame.
- ❌ scale روی parent → children هم scale می‌شوند (gاهی ناخواسته).
- ❌ degrees vs radians — Three.js radians استفاده می‌کند.

## Design Notes

- `THREE.MathUtils.clamp/lerp/damp` برای animation helpers.
- `damp` = exponential smoothing — smoother از lerp.
- برای camera follow: `camera.position.lerp(targetPos, 0.1)` هر frame.

## جمع‌بندی

- position/rotation/scale = local transform.
- quaternion برای smooth rotation interpolation.
- Direction vectors برای movement-relative-to-facing.

## جلسهٔ بعد

جلسهٔ ۱۹ — Lights و Shadows.

## لینک‌ها

- جلسهٔ ۱۱ — quaternions (deep dive)
- جلسهٔ ۲۲ — controls (OrbitControls از این transforms استفاده می‌کند)
