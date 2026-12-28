# جلسهٔ ۴۰ — Advanced Cameras و Scroll-Driven Scenes

## اهداف

- Camera rigs و follow systems.
- Camera path animation.
- Scroll-driven camera movement.
- Camera shake و FOV effects.
- Cinematic camera techniques.

## پیش‌نیاز

جلسهٔ ۶ (cameras), جلسهٔ ۱۲ (easing)

## مدت

۲ ساعت

## تئوری

### Camera Types

| Type | Use Case |
|---|---|
| Perspective | Natural view, most common |
| Orthographic | Isometric, technical |
| Array | Multi-view, picture-in-picture |
| Cube | Environment mapping, reflections |

### Camera Rig

Follow target با damping — smooth tracking:

```ts
camera.position.lerp(target + offset, 1 - Math.exp(-damping * delta));
camera.lookAt(target);
```

### Camera Path

CatmullRomCurve3 برای smooth camera movement:

```ts
const curve = new THREE.CatmullRomCurve3(points);
const pos = curve.getPointAt(t);
const tangent = curve.getTangentAt(t);
```

### Scroll-Driven

Scroll progress → camera position/rotation. برای storytelling:

```ts
const scrollProgress = scrollY / (documentHeight - windowHeight);
camera.position.lerpVectors(startPos, endPos, scrollProgress);
```

### Camera Effects

- **Shake**: random offset با decay — impacts.
- **FOV kick**: FOV increase — speed sensation.
- **Dolly zoom**: position + FOV compensation — vertigo effect.

## کد مهم

```ts
// Scroll camera
scroll.addEventListener('scroll', () => {
  const progress = window.scrollY / (document.body.scrollHeight - innerHeight);
  scrollCamera.setScroll(progress);
});

// Camera shake
function onExplosion() {
  shake.shake(0.5, 1.0);
}

// FOV kick
function onBoost() {
  fovKick.kick(20);
}
```

## اشتباهات رایج

- ❌ Camera path بدون lookAt → disorienting.
- ❌ Scroll بدون lerp → jittery.
- ❌ Shake بدون decay → permanent offset.
- ❌ FOV kick بدون return → stuck zoomed.

## Design Notes

- Camera = eye of viewer — controls attention.
- Smooth > instant — damping برای natural feel.
- Scroll-driven برای narrative — user controls pace.
- Shake برای impact — use sparingly.

## جمع‌بندی

- CameraRig برای follow, CameraPath برای cinematic.
- ScrollCamera برای storytelling.
- Effects (shake, FOV) برای drama.

## جلسهٔ بعد

فاز ۴ — glTF و Asset Pipeline.

## لینک‌ها

- جلسهٔ ۶ — cameras-projections
- جلسهٔ ۱۲ — interpolation-easing
- جلسهٔ ۵۰ — procedural scenes (پایان فاز ۴)
