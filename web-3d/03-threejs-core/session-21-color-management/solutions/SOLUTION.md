# راه‌حل تمرین‌های جلسهٔ ۲۱

## ۱. Exposure slider

```ts
slider.addEventListener("input", e => {
  renderer.toneMappingExposure = parseFloat(e.target.value);
});
```

## ۲. Color picker

```ts
picker.addEventListener("input", e => {
  mesh.material.color.set(e.target.value);
});
```

## ۳. HDR gradient

```ts
// Create DataTexture with values >1
const data = new Float32Array(256 * 4);
for (let i = 0; i < 256; i++) {
  data[i * 4] = i / 255 * 4; // up to 4.0 (HDR)
  data[i * 4 + 1] = 0.5;
  data[i * 4 + 2] = 0.5;
  data[i * 4 + 3] = 1;
}
const tex = new THREE.DataTexture(data, 256, 1, THREE.RGBAFormat, THREE.FloatType);
```

## ۴. Color temperature

```ts
const presets = {
  golden: { color: 0xffaa44, intensity: 1.5, ambient: 0x332211 },
  noon: { color: 0xffffff, intensity: 2.0, ambient: 0x888888 },
  moon: { color: 0x4488ff, intensity: 0.5, ambient: 0x112233 },
};
```

## ۵. Custom tone mapping

```glsl
// Simplified ACES approximation
vec3 ACESFilm(vec3 x) {
  return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0);
}
```

## ۶. Color grading

```ts
// In fragment shader after lighting:
color = pow(color, vec3(1.0/2.2)); // gamma
color += vec3(0.05, -0.02, 0.0);    // lift
color *= vec3(1.1, 1.0, 0.9);       // gain
```

## ۷. Color space audit

```ts
scene.traverse(obj => {
  if (obj.material?.map) {
    if (obj.material.map.colorSpace !== THREE.SRGBColorSpace) {
      console.warn(`Texture on ${obj.name} missing SRGBColorSpace`);
    }
  }
});
```
