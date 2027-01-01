# جلسهٔ ۷۲ — Custom Post-Processing Shaders

## اهداف

- Custom post-processing shaders با EffectComposer.
- ShaderPass برای custom effects.
- Common effects: grayscale, blur, chromatic aberration, pixelate, vignette.
- EffectComposer setup.

## پیش‌نیاز

جلسهٔ ۳۲ (post-processing-intro), جلسهٔ ۶۳ (glsl-fundamentals)

## مدت

۱٫۵ ساعت

## تئوری

### Post-Processing Pipeline

```
Render Scene → RenderPass → ShaderPass(es) → Output
```

### EffectComposer Setup

```ts
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

// Add custom pass
const customPass = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    intensity: { value: 1.0 }
  },
  vertexShader: `...`,
  fragmentShader: `...`
});
composer.addPass(customPass);

// Render
composer.render(); // Instead of renderer.render()
```

### Common Effects

#### Grayscale

```glsl
uniform sampler2D tDiffuse;
uniform float intensity;
varying vec2 vUv;

void main() {
  vec4 color = texture2D(tDiffuse, vUv);
  float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
  color.rgb = mix(color.rgb, vec3(gray), intensity);
  gl_FragColor = color;
}
```

#### Gaussian Blur

```glsl
uniform sampler2D tDiffuse;
uniform vec2 resolution;
uniform vec2 direction;
uniform float radius;
varying vec2 vUv;

void main() {
  vec2 texelSize = 1.0 / resolution;
  vec4 color = vec4(0.0);
  float total = 0.0;

  for (float i = -radius; i <= radius; i++) {
    vec2 offset = direction * texelSize * i;
    float weight = 1.0 - abs(i) / (radius + 1.0);
    color += texture2D(tDiffuse, vUv + offset) * weight;
    total += weight;
  }

  gl_FragColor = color / total;
}
```

#### Chromatic Aberration

```glsl
uniform sampler2D tDiffuse;
uniform vec2 offset;
varying vec2 vUv;

void main() {
  vec4 r = texture2D(tDiffuse, vUv + offset);
  vec4 g = texture2D(tDiffuse, vUv);
  vec4 b = texture2D(tDiffuse, vUv - offset);
  gl_FragColor = vec4(r.r, g.g, b.b, 1.0);
}
```

#### Pixelate

```glsl
uniform sampler2D tDiffuse;
uniform float pixelSize;
varying vec2 vUv;

void main() {
  vec2 grid = floor(vUv * pixelSize) / pixelSize;
  vec2 center = grid + 0.5 / pixelSize;
  gl_FragColor = texture2D(tDiffuse, center);
}
```

#### Vignette

```glsl
uniform sampler2D tDiffuse;
uniform float intensity;
uniform float radius;
varying vec2 vUv;

void main() {
  vec4 color = texture2D(tDiffuse, vUv);
  vec2 uv = vUv - 0.5;
  float dist = length(uv);
  float vignette = smoothstep(radius, radius + intensity, dist);
  color.rgb *= 1.0 - vignette;
  gl_FragColor = color;
}
```

## کد مهم

```ts
// Create custom pass
const pass = createShaderPass("grayscale");
pass.uniforms.intensity.value = 0.5;

// Create composer
const composer = createComposer(renderer, scene, camera, ["grayscale", "vignette"]);
```

## اشتباهات رایج

- ❌ Forgetting `tDiffuse` uniform → black screen.
- ❌ Not calling `composer.render()` → no output.
- ❌ Too many passes → performance issues.
- ❌ Wrong uniform types → shader errors.

## Design Notes

- Post-processing = screen-space effects.
- tDiffuse = input texture from previous pass.
- Multiple passes = combine effects.
- Performance = each pass = full screen render.
- Mobile = limit passes, reduce resolution.

## جمع‌بندی

- EffectComposer = post-processing pipeline.
- ShaderPass = custom shader pass.
- Common effects: grayscale, blur, aberration, pixelate, vignette.
- tDiffuse = input texture.
- Performance = limit passes on mobile.

## جلسهٔ بعد

جلسهٔ ۷۳ — GPGPU Particles.

## لینک‌ها

- جلسهٔ ۳۲ — post-processing-intro
- جلسهٔ ۳۳ — bloom-dof
- جلسهٔ ۳۴ — ssao-outlines-colorgrading
- جلسهٔ ۳۹ — render-targets-clipping
