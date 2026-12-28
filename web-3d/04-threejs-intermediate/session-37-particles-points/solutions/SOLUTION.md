# راه‌حل تمرین‌های جلسهٔ ۳۷

## ۱. Snow

```ts
const snow = createSnowEffect(1000, 50);
scene.add(snow);
// In animate: snow.userData.update(delta)
```

## ۲. Fire

```ts
const fire = createParticleSystem({
  count: 500,
  size: 0.3,
  color: 0xff6600,
  velocity: { x: 0, y: 3, z: 0 },
  lifetime: 2,
});
material.blending = THREE.AdditiveBlending;
```

## ۳. Emitter

```ts
const emitter = new ParticleEmitter(1000, 100);
emitter.emit(origin, direction, 10);
// Update each frame
```

## ۴. Color gradient

```ts
// In update: interpolate color based on life ratio
const t = 1 - (life / maxLife);
color.r = lerp(1, 0, t); // fade to black
```

## ۵. Smoke

```ts
const smoke = createParticleSystem({
  count: 200,
  size: 2,
  color: 0x888888,
  velocity: { x: 0, y: 1, z: 0 },
  lifetime: 5,
});
material.opacity = 0.3;
```

## ۶. GPU particles

```ts
// Use transform feedback or compute shader
// Store positions in texture, update in shader
```

## ۷. Interactive

```ts
// Check distance to mouse ray
if (dist < radius) {
  velocity.add(direction * force);
}
```

## ۸. Collision

```ts
if (pos.y < groundY) {
  pos.y = groundY;
  vel.y = Math.abs(vel.y) * 0.5; // bounce
}
```
