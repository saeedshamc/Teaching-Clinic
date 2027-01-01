# راه‌حل تمرین‌های جلسهٔ ۷۲

## ۱. Grayscale

```ts
const pass = createShaderPass("grayscale");
pass.uniforms.intensity.value = 1.0;
composer.addPass(pass);
```

## ۲. Vignette

```ts
const pass = createShaderPass("vignette");
pass.uniforms.intensity.value = 0.5;
composer.addPass(pass);
```

## ۳. Blur

```ts
const pass = createShaderPass("blur");
pass.uniforms.radius.value = 2.0;
// Need two passes for H+V blur
composer.addPass(pass);
pass.uniforms.direction.value.set(0, 1); // Vertical
composer.addPass(pass);
```

## ۴. Custom shader

```ts
const customShader = {
  uniforms: {
    tDiffuse: { value: null },
    time: { value: 0 }
  },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      color.rgb *= 0.5 + 0.5 * sin(time);
      gl_FragColor = color;
    }
  `
};
```

## ۵. Multiple passes

```ts
const composer = createComposer(renderer, scene, camera, ["grayscale", "vignette", "blur"]);
```

## ۶. Animated uniform

```ts
// In animate loop
composer.passes[1].uniforms.time.value = clock.getElapsedTime();
```

## ۷. Custom composer

```ts
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(createShaderPass("grayscale"));
composer.addPass(createShaderPass("blur"));
composer.addPass(createShaderPass("vignette"));
composer.addPass(new OutputPass());
```

## ۸. Performance

```ts
// Each pass = full screen render
// 3 passes ≈ 3x render cost
// Mobile: use fewer passes or lower resolution
// Measure with renderer.info.render.calls
```
