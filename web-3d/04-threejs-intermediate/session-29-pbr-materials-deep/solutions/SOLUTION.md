# راه‌حل تمرین‌های جلسهٔ ۲۹

## ۱. Comparison panel

```ts
const presets = ["plastic", "metal", "gold", "glass", "carPaint"];
presets.forEach((name, i) => {
  const mat = createPBRMaterial(PBR_PRESETS[name]);
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.8), mat);
  mesh.position.set(i * 2.5 - 5, 0, 0);
  mesh.userData.preset = name;
  scene.add(mesh);
});
```

## ۲. Env toggle

```ts
window.addEventListener("keydown", e => {
  if (e.key === "e") {
    scene.environment = scene.environment ? null : envMap;
  }
});
```

## ۳. Custom material

```ts
const mat = new THREE.MeshPhysicalMaterial({
  color: 0x888888,
  metalness: 0.5,
  roughness: 0.1,
  clearcoat: 0.8,
  clearcoatRoughness: 0.05,
});
```

## ۴. Velvet

```ts
const velvet = createPBRMaterial({
  color: 0x660033,
  metalness: 0,
  roughness: 0.9,
  sheen: 1.0,
  sheenRoughness: 0.5,
  sheenColor: 0xff66aa,
});
```

## ۵. HDRI

```ts
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
new RGBELoader().load("env.hdr", (tex) => {
  tex.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = tex;
});
```

## ۶. Material morphing

```ts
function lerpMaterial(mat1, mat2, t) {
  mat1.metalness = lerp(mat1.metalness, mat2.metalness, t);
  mat1.roughness = lerp(mat1.roughness, mat2.roughness, t);
  mat1.color.lerp(mat2.color, t);
}
```

## ۷. Custom BRDF

```glsl
// Cook-Torrance approximation
vec3 brdf(vec3 N, vec3 V, vec3 L, vec3 F0, float roughness) {
  vec3 H = normalize(V + L);
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.0);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = max(dot(V, H), 0.0);
  // D, G, F terms...
  return color * NdotL / PI;
}
```
