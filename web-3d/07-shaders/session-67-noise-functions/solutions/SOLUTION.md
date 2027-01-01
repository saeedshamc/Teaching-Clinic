# راه‌حل تمرین‌های جلسهٔ ۶۷

## ۱. Noise test

```ts
for (let i = 0; i < 100; i++) {
  const v = valueNoiseJS(Math.random() * 10, Math.random() * 10);
  expect(v).toBeGreaterThanOrEqual(0);
  expect(v).toBeLessThanOrEqual(1);
}
```

## ۲. FBM test

```ts
const v1 = fbmJS(1.0, 1.0, 1);  // 1 octave
const v5 = fbmJS(1.0, 1.0, 5);  // 5 octaves
// Different values = more detail
```

## ۳. Terrain shader

```glsl
// Vertex shader
varying vec2 vUv;
uniform float time;

float fbm(vec2 p) { /* ... */ }

void main() {
  vUv = uv;
  vec3 pos = position;
  pos.z += fbm(pos.xy * 0.1) * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

## ۴. Cloud shader

```glsl
// Fragment shader
varying vec2 vUv;
float fbm(vec2 p) { /* ... */ }

void main() {
  float n = fbm(vUv * 5.0 + time * 0.1);
  float cloud = smoothstep(0.4, 0.6, n);
  vec3 color = mix(vec3(0.5, 0.7, 1.0), vec3(1.0), cloud);
  gl_FragColor = vec4(color, 1.0);
}
```

## ۵. Cellular noise

```glsl
// Voronoi/cellular noise
vec2 hash2(vec2 p) {
  return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
}

float cellular(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 point = hash2(i + neighbor);
      vec2 diff = neighbor + point - f;
      minDist = min(minDist, length(diff));
    }
  }
  return minDist;
}
```

## ۶. Noise animation

```glsl
uniform float time;
float n = fbm(vUv * 5.0 + vec2(time * 0.1, 0.0));
```

## ۷. Domain warping

```glsl
vec2 warp = vec2(
  fbm(p + vec2(0.0, 0.0)),
  fbm(p + vec2(5.2, 1.3))
) * 0.5;
float n = fbm(p + warp);
```

## 8. Performance

```glsl
// 3 octaves = fast, good quality
// 5 octaves = medium, better quality
// 8+ octaves = slow, best quality
// Test with different octave counts
```
