# جلسهٔ ۲۲ — Controls: OrbitControls و سایر

## اهداف

- `OrbitControls` را نصب و تنظیم کنید.
- damping، limits و auto-rotate را به‌کار ببرید.
- camera transitions و presets بسازید.
- controls را با UI integrate کنید.

## پیش‌نیاز

جلسهٔ ۱۸، ۲۱

## مدت

۱ ساعت

## تئوری

### OrbitControls

```ts
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
const controls = new OrbitControls(camera, renderer.domElement);
controls.update(); // required each frame for damping
```

### Key Properties

| Property | Effect |
|---|---|
| enableDamping | smooth، inertia |
| rotateSpeed | mouse sensitivity |
| minDistance/maxDistance | zoom limits |
| minPolarAngle/maxPolarAngle | vertical limits |
| autoRotate | showcase mode |
| target | rotation center |

### Other Controls

- **MapControls** — pan + rotate (2D map style)
- **TrackballControls** — free rotation
- **FlyControls** — FPS-style
- **PointerLockControls** — first-person
- **ArcballControls** — trackball variant

## کد مهم

```ts
// Damping requires update() every frame
function animate() {
  controls.update();
  renderer.render(scene, camera);
}

// Camera transition
function transitionTo(pos, lookAt, duration) {
  const start = camera.position.clone();
  const t0 = performance.now();
  function tick() {
    const t = Math.min(1, (performance.now() - t0) / duration);
    const e = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(start, pos, e);
    controls.target.lerp(startTarget, e);
    if (t < 1) requestAnimationFrame(tick);
  }
  tick();
}
```

## اشتباهات رایج

- ❌ فراموش `controls.update()` در animation loop → damping کار نمی‌کند.
- ❌ controls.enabled=false فراموش enable کردن بعد از UI interaction.
- ❌ min/maxDistance نامناسب → camera داخل object می‌رود یا خیلی دور.
- ❌ target را set نکردن → camera دور نقطهٔ اشتباه می‌چرخد.

## Design Notes

- Damping = premium feel — همیشه enable کنید.
- minPolarAngle < π/2 → جلوگیری از رفتن زیر ground.
- Auto-rotate برای product showcase.

## جمع‌بندی

- OrbitControls = default برای 3D inspection.
- update() هر frame لازم است.
- Transitions با easing برای smooth camera moves.

## جلسهٔ بعد

جلسهٔ ۲۳ — Raycasting و Picking.

## لینک‌ها

- جلسهٔ ۲۳ — raycasting (click select objects)
- جلسهٔ ۲۶ — responsive (controls + resize)
