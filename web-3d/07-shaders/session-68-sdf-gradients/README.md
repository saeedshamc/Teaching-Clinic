# جلسهٔ ۶۸ — SDF و Gradients

## اهداف

- Signed Distance Functions (SDF).
- SDF primitives: sphere, box, torus.
- CSG operations: union, subtraction, intersection.
- Gradients برای normals.
- Ray marching.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۶۷ (noise-functions)

## مدت

۱٫۵ ساعت

## تئوری

### SDF Basics

SDF = function که distance به nearest surface را برمی‌گرداند:
- **Negative** = inside
- **Zero** = on surface
- **Positive** = outside

```glsl
float sdSphere(vec3 p, float r) {
  return length(p) - r;
}
```

### Primitives

```glsl
// Sphere
float sdSphere(vec3 p, float r) {
  return length(p) - r;
}

// Box
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// Torus
float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}
```

### CSG Operations

```glsl
// Union
float opUnion(float d1, float d2) {
  return min(d1, d2);
}

// Subtraction
float opSubtraction(float d1, float d2) {
  return max(d1, -d2);
}

// Intersection
float opIntersection(float d1, float d2) {
  return max(d1, d2);
}

// Smooth Union (blending)
float opSmoothUnion(float d1, float d2, float k) {
  float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return mix(d2, d1, h) - k * h * (1.0 - h);
}
```

### Gradient (Normals)

```glsl
vec3 sdfGradient(vec3 p, float epsilon) {
  vec2 e = vec2(epsilon, 0.0);
  return normalize(vec3(
    sdScene(p + e.xyy) - sdScene(p - e.xyy),
    sdScene(p + e.yxy) - sdScene(p - e.yxy),
    sdScene(p + e.yyx) - sdScene(p - e.yyx)
  ) / (2.0 * epsilon));
}
```

### Ray Marching

```glsl
vec2 raymarch(vec3 ro, vec3 rd) {
  float t = 0.0;
  for (int i = 0; i < 100; i++) {
    vec3 p = ro + rd * t;
    float d = sdScene(p);
    if (d < 0.001) return vec2(t, d); // Hit
    t += d; // March forward
    if (t > 100.0) break; // Max distance
  }
  return vec2(-1.0, -1.0); // Miss
}
```

## کد مهم

```ts
// JS reference
const d = sdSphereJS(0, 0, 0, 1); // Inside = negative
const d = sdBoxJS(1.5, 0, 0, 1, 1, 1); // Outside = positive

// GLSL primitives
const sphere = SDF_PRIMITIVES.sphere;
const box = SDF_PRIMITIVES.box;
```

## اشتباهات رایج

- ❌ Wrong sign → inside/outside reversed.
- ❌ Missing gradient → flat shading.
- ❌ Too many ray march steps → slow.
- ❌ Epsilon too small → noise, too large → inaccurate.

## Design Notes

- SDF = mathematical shapes — precise control.
- CSG = combine shapes — complex models.
- Gradient = surface normals — realistic lighting.
- Ray marching = render SDF — unique aesthetic.
- Smooth operations = organic blending.

## جمع‌بندی

- SDF = distance field — negative inside, positive outside.
- Primitives = building blocks.
- CSG = combine shapes.
- Gradient = normals for lighting.
- Ray marching = render SDF scenes.

## جلسهٔ بعد

جلسهٔ ۶۹ — Distortions و Wave Effects (آخر فاز ۵).

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۶۷ — noise-functions
- جلسهٔ ۰۵ — rendering-pipeline
