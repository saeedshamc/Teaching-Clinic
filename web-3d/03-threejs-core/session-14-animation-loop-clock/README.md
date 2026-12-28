# جلسهٔ ۱۴ — Animation Loop و Clock

## اهداف

- `THREE.Clock` و `getDelta()` را برای frame-rate independent animation به‌کار ببرید.
- Fixed timestep برای physics پیاده کنید.
- Pause/resume و FPS tracking اضافه کنید.

## پیش‌نیاز

جلسهٔ ۱۳، جلسهٔ ۸ (render loop theory)

## مدت

۱ ساعت

## تئوری

### چرا delta time؟

```ts
// ❌ Bad: frame-rate dependent
cube.rotation.y += 0.01; // 60fps → ۲ برابر سریع‌تر از 30fps

// ✅ Good: frame-rate independent
cube.rotation.y += delta * speed; // همیشه یکسان
```

### THREE.Clock vs requestAnimationFrame timestamp

هر دو کار می‌کنند. `clock.getDelta()` راحت‌تر است چون auto-reset می‌کند. Timestamp آرگومان rAF برای fixed timestep دقیق‌تر است.

### Fixed Timestep

برای physics: `FixedUpdate.update(now)` تعداد stepهای لازم را برمی‌گرداند. هر step دقیقاً `1/60s` است — deterministic.

## کد مهم

`GameClock` — wrapper با pause و FPS tracking.
`FixedUpdate` — accumulator pattern با maxSteps cap.

## اشتباهات رایج

- ❌ فراموش کردن `delta` — animation روی 30fps نصف سرعت.
- ❌ fixed timestep بدون maxSteps — spiral of death.
- ❌ استفاده از `setInterval` به‌جای rAF — sync با display نمی‌شود.

## جمع‌بندی

- `clock.getDelta()` برای animation.
- `FixedUpdate` برای physics.
- Pause با برگرداندن delta=0.

## جلسهٔ بعد

جلسهٔ ۱۵ — Geometries و BufferGeometry.

## لینک‌ها

- جلسهٔ ۸ — render loop theory
- جلسهٔ ۱۲ — easing (برای smooth animation)
