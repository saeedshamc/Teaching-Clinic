# راه‌حل تمرین‌های جلسهٔ ۶۸

## ۱. SDF test

```ts
const inside = sdSphereJS(0, 0, 0, 1); // Negative
const outside = sdSphereJS(2, 0, 0, 1); // Positive
const surface = sdSphereJS(1, 0, 0, 1); // ~0
```

## ۲. CSG union

```glsl
float d1 = sdSphere(p - vec3(-1.0, 0.0, 0.0), 0.5);
float d2 = sdSphere(p - vec3(1.0, 0.0, 0.0), 0.5);
float d = opUnion(d1, d2);
```

## ۳. CSG subtraction

```glsl
float box = sdBox(p, vec3(1.0));
float sphere = sdSphere(p, 0.5);
float d = opSubtraction(box, sphere);
```

## ۴. Gradient

```glsl
vec3 normal = sdfGradient(p, 0.001);
// Use for lighting
float diff = max(dot(normal, lightDir), 0.0);
```

## ۵. Ray marching

```glsl
// See RAY_MARCHING in src/sdf.ts
vec2 hit = raymarch(ro, rd, 100.0, 100.0);
if (hit.x > 0.0) {
  vec3 p = ro + rd * hit.x;
  vec3 normal = sdfGradient(p, 0.001);
  // Shade...
}
```

## ۶. Smooth union

```glsl
float d = opSmoothUnion(d1, d2, 0.5);
// k = smoothing radius
```

## ۷. SDF terrain

```glsl
float sdTerrain(vec3 p) {
  float height = fbm(p.xz * 0.1) * 2.0;
  return p.y - height;
}
```

## ۸. SDF characters

```glsl
// Combine primitives
float body = sdCapsule(p, vec3(0,0,0), vec3(0,1,0), 0.3);
float head = sdSphere(p - vec3(0,1.5,0), 0.25);
float d = opSmoothUnion(body, head, 0.1);
```
