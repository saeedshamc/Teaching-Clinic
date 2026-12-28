# راه‌حل تمرین‌های جلسهٔ ۱۴

## ۱. FPS display

```ts
setInterval(() => {
  const el = document.getElementById("fps");
  if (el) el.textContent = `${clock.averageFPS.toFixed(0)} FPS`;
}, 1000);
```

## ۲. Slow motion

```ts
let timeScale = 1;
window.addEventListener("keydown", e => {
  if (e.key === "s") timeScale = timeScale === 1 ? 0.5 : 1;
});
const delta = clock.getDelta() * timeScale;
```

## ۳. Pause on blur

```ts
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clock.pause();
  else clock.resume();
});
```

## ۴. Multiple objects

```ts
const objects = [cube1, cube2, cube3];
const speeds = [0.5, 1.0, 2.0];
objects.forEach((obj, i) => {
  obj.rotation.y += delta * speeds[i];
});
```

## ۵. Spiral detector

```ts
let spiralWarnings = 0;
const steps = fixed.update(now);
if (steps === fixed.maxSteps) spiralWarnings++;
else spiralWarnings = 0;
if (spiralWarnings > 5) console.warn("Spiral of death detected!");
```

## ۶. Interpolation

```ts
// Store previous and current physics positions
const alpha = fixed.accumulator / fixed.step;
const renderPos = prevPos.lerp(currPos, alpha);
```

## ۷. Verlet

```ts
// position += velocity * dt + 0.5 * acceleration * dt²
// velocity += acceleration * dt
```
