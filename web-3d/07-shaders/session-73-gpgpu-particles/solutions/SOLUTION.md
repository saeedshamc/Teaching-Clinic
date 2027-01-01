# راه‌حل تمرین‌های جلسهٔ ۷۳

## ۱. Texture size

```ts
const { width, height } = getTextureSize(10000);
// Returns 128x128 = 16384 particles max
```

## ۲. Data init

```ts
const data = initializeParticleData(10000);
const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.FloatType);
```

## ۳. Simulation

```glsl
// See SIMULATION_VERTEX in src/gpgpu.ts
// Reads texture, updates physics, writes to render target
```

## ۴. Render

```glsl
// See RENDER_VERTEX and RENDER_FRAGMENT
// Reads texture, positions particles, draws sprites
```

## ۵. Ping-pong

```ts
const targets = [target1, target2];
let readIndex = 0;

function update() {
  const readTarget = targets[readIndex];
  const writeTarget = targets[1 - readIndex];
  
  renderer.setRenderTarget(writeTarget);
  renderer.render(simScene, simCamera);
  
  readIndex = 1 - readIndex;
}
```

## ۶. Respawn

```glsl
if (life < 0.0) {
  position = vec3(0.0);
  velocity = vec3(random(-1,1), 2.0, random(-1,1));
  life = 5.0;
}
```

## ۷. Collision

```glsl
// Sphere collision
float dist = length(position - sphereCenter);
if (dist < sphereRadius) {
  vec3 normal = normalize(position - sphereCenter);
  velocity = reflect(velocity, normal) * 0.8;
  position = sphereCenter + normal * sphereRadius;
}
```

## ۸. Performance

```ts
// GPGPU: 10k-100k particles at 60fps
// CPU: ~1k particles before slowdown
// GPU: parallel processing, no CPU-GPU sync
```
