# راه‌حل تمرین‌های جلسهٔ ۳۴

## ۱. SSAO radius

```ts
slider.addEventListener("input", e => {
  ssaoPass.uniforms.radius.value = parseFloat(e.target.value);
});
```

## ۲. Outline color

```ts
colorPicker.addEventListener("input", e => {
  outlinePass.uniforms.color.value.set(e.target.value);
});
```

## ۳. Grading presets

```ts
const presets = {
  noir: { saturation: 0, contrast: 1.3, temperature: -0.2 },
  warm: { saturation: 1.1, contrast: 1.05, temperature: 0.3 },
};
```

## ۴. Auto threshold

```ts
const edgeDensity = countEdges(depthTexture);
outlinePass.uniforms.threshold.value = edgeDensity * 0.5;
```

## ۵. Selective SSAO

```ts
ssaoPass.layerMask = 1;
heroObject.layers.enable(1);
```

## ۶. Dynamic thickness

```ts
const dist = camera.position.distanceTo(object.position);
outlinePass.uniforms.thickness.value = dist * 0.01;
```

## ۷. Toon shading

```glsl
// Posterize
float levels = 4.0;
color = floor(color * levels) / levels;
// Gradient map
color = mix(shadowColor, highlightColor, color);
```

## ۸. HDR grading

```glsl
color *= exposure;
color = whiteBalance(color, temperature, tint);
color = toneCurve(color, contrast, shoulder, toe);
```
