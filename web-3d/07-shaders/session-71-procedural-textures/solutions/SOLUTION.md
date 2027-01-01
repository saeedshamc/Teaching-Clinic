# راه‌حل تمرین‌های جلسهٔ ۷۱

## ۱. Checkerboard

```ts
const v1 = checkerboardJS(0.0, 0.0, 10); // 0
const v2 = checkerboardJS(0.06, 0.0, 10); // 1
expect(v1).not.toBe(v2);
```

## ۲. Gradient

```ts
const c1 = [1, 0, 0], c2 = [0, 1, 0], c3 = [0, 0, 1];
const mid = gradientJS(0.5, 0, c1, c2, c3);
// Returns c2 at midpoint
```

## ۳. Marble

```glsl
float marble(vec2 uv, float frequency, float amplitude) {
  float n = fbm(uv * 5.0);
  return sin(uv.x * frequency + n * amplitude);
}
vec3 color = vec3(0.5 + 0.5 * marble(vUv, 10.0, 2.0));
```

## ۴. Wood

```glsl
float wood(vec2 uv, float frequency, float amplitude) {
  float n = fbm(vec2(uv.x * 0.1, uv.y * 5.0));
  return sin(uv.x * frequency + n * amplitude);
}
vec3 color = vec3(0.6, 0.4, 0.2) * (0.8 + 0.2 * wood(vUv, 10.0, 3.0));
```

## ۵. Custom pattern

```glsl
float pattern = checkerboard(vUv, 10.0) * stripes(vUv, 5.0, 0.0);
vec3 color = mix(vec3(1,0,0), vec3(0,0,1), pattern);
```

## 6. Animated

```glsl
uniform float uTime;
float pattern = checkerboard(vUv + uTime * 0.1, 10.0);
```

## ۷. Texture atlas

```glsl
// Use UV offset to select texture region
vec2 atlasUv = vUv * 0.5 + vec2(0.5, 0.0); // Top-right quadrant
float pattern = checkerboard(atlasUv, 10.0);
```

## ۸. Performance

```ts
// Simple patterns = fast
// Complex fbm = slow
// Test with different scale/frequency
// Mobile: reduce octaves, simplify patterns
```
