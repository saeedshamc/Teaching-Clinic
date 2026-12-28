# راه‌حل تمرین‌های جلسهٔ ۳۲

## ۱. Effect toggle

```ts
const toggle = document.createElement("input");
toggle.type = "checkbox";
toggle.addEventListener("change", e => {
  pass.enabled = e.target.checked;
});
```

## ۲. Parameter sliders

```ts
const slider = document.createElement("input");
slider.type = "range";
slider.min = "0"; slider.max = "1"; slider.step = "0.01";
slider.addEventListener("input", e => {
  pass.uniforms.amount.value = parseFloat(e.target.value);
});
```

## ۳. Effect ordering

```ts
// Remove and re-add passes
composer.removePass(pass1);
composer.addPass(pass1); // moves to end
```

## ۴. Performance mode

```ts
function setQuality(low: boolean) {
  bloomPass.enabled = !low;
  vignettePass.enabled = !low;
  pixelRatio = low ? 1 : 2;
  composer.setPixelRatio(pixelRatio);
}
```

## ۵. Color grading

```glsl
uniform float lift, gamma, gain;
vec3 color = texture2D(tDiffuse, vUv).rgb;
color = pow(color * gain + lift, vec3(1.0 / gamma));
gl_FragColor = vec4(color, 1.0);
```

## ۶. Film grain

```glsl
float grain = fract(sin(dot(vUv * time, vec2(12.9898, 78.233))) * 43758.5453);
color.rgb += (grain - 0.5) * 0.05;
```

## ۷. Multi-pass

```ts
const effects = [bloom, vignette, grain, chromatic, pixelate];
// Reorder array, rebuild composer
```
