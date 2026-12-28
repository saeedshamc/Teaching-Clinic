# راه‌حل تمرین‌های جلسهٔ ۱۹

## ۱. Color cycling

```ts
const hue = (t * 0.1) % 1;
key.color.setHSL(hue, 0.8, 0.5);
```

## ۲. Shadow toggle

```ts
window.addEventListener("keydown", e => {
  if (e.key === "s") {
    renderer.shadowMap.enabled = !renderer.shadowMap.enabled;
    scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
  }
});
```

## ۳. Spotlight follow

```ts
window.addEventListener("mousemove", e => {
  spot.position.x = (e.clientX / innerWidth - 0.5) * 20;
  spot.position.z = (e.clientY / innerHeight - 0.5) * 20;
});
```

## ۴. Hemisphere

```ts
const hemi = new THREE.HemisphereLight(0x87ceeb, 0x8b4513, 0.6);
scene.add(hemi);
```

## ۵. Shadow acne

```ts
// Increase normalBias or decrease bias
light.shadow.bias = -0.0001;
light.shadow.normalBias = 0.05;
```

## ۶. Multiple shadows

```ts
// Each shadow-casting light adds a shadow map render pass
// Check: renderer.info.render.calls increases
```

## ۷. Light falloff viz

```ts
const grid = new THREE.GridHelper(20, 20);
grid.material.transparent = true;
grid.material.opacity = 0.3;
scene.add(grid);
// Manually compute distance-based brightness per cell
```
