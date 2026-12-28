# راه‌حل تمرین‌های جلسهٔ ۱۸

## ۱. Follow target

```ts
const offset = getForward(player).multiplyScalar(2);
const targetPos = player.position.clone().add(offset);
moveTowards(follower, targetPos, 5 * delta);
```

## ۲. Bounce ball

```ts
ball.position.y = Math.abs(Math.sin(t * 2)) * 3;
ball.rotation.x += delta;
```

## ۳. Smooth camera

```ts
const desiredPos = target.position.clone().add(new THREE.Vector3(0, 3, 8));
camera.position.lerp(desiredPos, 1 - Math.exp(-5 * delta)); // exponential damp
camera.lookAt(target.position);
```

## ۴. Spherical camera

```ts
setFromSpherical(camera, radius, phi, theta);
camera.lookAt(target.position);
// theta -= deltaX * 0.005; phi -= deltaY * 0.005;
```

## ۵. Transform debug

```ts
window.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") obj.rotation.y -= 0.1;
  if (e.key === "ArrowRight") obj.rotation.y += 0.1;
});
setInterval(() => console.log(obj.matrixWorld.elements), 1000);
```

## ۶. Local vs world

```ts
child.position.set(1, 0, 0); // local
parent.rotation.y = Math.PI / 2;
const worldPos = getWorldPosition(child); // ≈ (0, 0, -1) after rotation
```

## ۷. Damp implementation

```ts
function damp(current: number, target: number, lambda: number, dt: number): number {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}
// vs lerp(current, target, 0.1) — damp is frame-rate independent
```
