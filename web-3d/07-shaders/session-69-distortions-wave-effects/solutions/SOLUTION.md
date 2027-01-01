# راه‌حل تمرین‌های جلسهٔ ۶۹

## ۱. Wave shader

```ts
const shader = createWaveShader({
  type: "sine", amplitude: 0.1, frequency: 5, speed: 2
});
// Inject into material via onBeforeCompile
```

## ۲. Time animation

```ts
// In animate loop
material.userData.shader.uniforms.uTime.value = clock.getElapsedTime();
```

## ۳. Ripple

```ts
const ripple = createRippleShader({
  center: [0, 0, 0], speed: 2, frequency: 5, amplitude: 0.1
});
```

## ۴. Flag

```ts
const flag = createFlagWave({
  amplitude: 0.2, frequency: 2, speed: 3, segments: 50
});
// Use PlaneGeometry(1, 1, 50, 1)
```

## ۵. Noise waves

```glsl
// Requires noise functions from session 67
transformed.y += fbm(position.xz * 2.0 + uTime * 0.5) * 0.3;
```

## ۶. Multiple waves

```glsl
float wave1 = sin(position.x * 5.0 + uTime) * 0.1;
float wave2 = sin(position.z * 3.0 - uTime * 0.7) * 0.05;
transformed.y += wave1 + wave2;
```

## ۷. Water surface

```glsl
// Combine waves + normal distortion + reflection
// See sessions 66, 67, 68 for techniques
```

## 8. Performance

```ts
// Test different segment counts
const segments = [10, 25, 50, 100];
// Measure FPS for each
```
