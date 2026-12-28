# راه‌حل تمرین‌های جلسهٔ ۳۳

## ۱. Bloom slider

```ts
slider.addEventListener("input", e => {
  bloomPass.strength = parseFloat(e.target.value);
});
```

## ۲. Grading switcher

```ts
dropdown.addEventListener("change", e => {
  applyGradingPreset(gradingPass, e.target.value);
});
```

## ۳. DOF focus

```ts
const dist = camera.position.distanceTo(subject.position);
dofPass.uniforms.focusDistance.value = dist;
```

## ۴. Auto threshold

```ts
// Sample average brightness
let total = 0;
for (const px of pixelData) total += px.r + px.g + px.b;
const avg = total / (pixelData.length * 3);
bloomPass.threshold = Math.max(0.5, avg * 1.5);
```

## ۵. Selective bloom

```ts
// Use layers — only layer 1 blooms
bloomPass.layerMask = 1;
subject.layers.enable(1);
```

## ۶. Animated grain

```ts
grainPass.uniforms.intensity.value = 
  0.03 + Math.sin(time * 0.5) * 0.02;
```

## ۷. Cinematic pipeline

```ts
const cinematic = [
  new RenderPass(scene, camera),
  bloomPass, dofPass, grainPass,
  gradingPass, vignettePass,
  new OutputPass(),
];
```

## ۸. Performance mode

```ts
if (isLowEnd) {
  dofPass.enabled = false;
  ssaoPass.enabled = false;
  // keep bloom for visual impact
}
```
