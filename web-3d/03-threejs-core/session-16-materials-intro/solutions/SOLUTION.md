# راه‌حل تمرین‌های جلسهٔ ۱۶

## ۱. Material switcher

```ts
const mats = [basic, lambert, phong, standard, physical];
let idx = 0;
window.addEventListener("keydown", e => {
  if (e.key >= "1" && e.key <= "5") {
    idx = parseInt(e.key) - 1;
    mesh.material = mats[idx];
  }
});
```

## ۲. Emissive pulse

```ts
const mat = new THREE.MeshStandardMaterial({
  color: 0x222222,
  emissive: 0xff4400,
  emissiveIntensity: 1,
});
function animate() {
  mat.emissiveIntensity = 1 + Math.sin(time * 3) * 0.5;
}
```

## ۳. Sliders

```ts
roughnessSlider.addEventListener("input", e => {
  mat.roughness = parseFloat(e.target.value);
});
```

## ۴. Transparent sorting

```ts
// Three.js sorts transparent objects by depth automatically
// But you can force order with renderOrder
mesh1.renderOrder = 1;
mesh2.renderOrder = 2;
```

## ۵. onBeforeCompile

```ts
mat.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <emissivemap_fragment>",
    `#include <emissivemap_fragment>
     float fresnel = pow(1.0 - dot(normal, viewDir), 3.0);
     totalEmissiveRadiance += fresnel * vec3(0.5, 0.8, 1.0);`
  );
};
```

## ۶. Material cloning

```ts
const mat2 = mat.clone(); // shallow copy of properties
mat2.color.set(0xff0000); // doesn't affect original
```

## ۷. Material library

```ts
const PRESETS = {
  metal: { metalness: 1.0, roughness: 0.2 },
  plastic: { metalness: 0.0, roughness: 0.4 },
  glass: { metalness: 0.0, roughness: 0.05, transparent: true, opacity: 0.3 },
  rubber: { metalness: 0.0, roughness: 0.9 },
};
```
