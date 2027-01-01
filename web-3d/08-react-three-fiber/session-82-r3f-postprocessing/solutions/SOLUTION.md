# راه‌حل تمرین‌های جلسهٔ ۸۲

## ۱. Bloom

```tsx
<EffectComposer>
  <Bloom intensity={0.5} luminanceThreshold={0.2} mipmapBlur />
</EffectComposer>
```

## ۲. Vignette

```tsx
<EffectComposer>
  <Vignette offset={0.3} darkness={0.7} />
</EffectComposer>
```

## ۳. Multiple effects

```tsx
<EffectComposer>
  <Bloom intensity={0.5} />
  <Vignette offset={0.3} darkness={0.7} />
  <Noise premultiply />
</EffectComposer>
```

## ۴. SMAA

```tsx
<EffectComposer multisampling={0}>
  <SMAA />
  <Bloom intensity={0.5} />
</EffectComposer>
```

## ۵. Custom shader

```tsx
import { ShaderPass } from 'postprocessing';

const CustomShader = {
  uniforms: new Map([['intensity', new Uniform(0.5)]]),
  vertexShader: `void main() { gl_Position = vec4(position, 1.0); }`,
  fragmentShader: `void main() { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }`,
};

<EffectComposer>
  <ShaderPass shader={CustomShader} />
</EffectComposer>
```

## ۶. Mobile detection

```tsx
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

{!isMobile && (
  <EffectComposer>
    <Bloom intensity={0.5} />
  </EffectComposer>
)}
```

## ۷. Effect presets

```tsx
const presets = {
  cinematic: [<Bloom />, <DepthOfField />, <Vignette />],
  retro: [<Grayscale />, <Pixelation />, <Scanline />],
  minimal: [<Vignette />],
};
```

## ۸. Performance

```ts
// Each effect = render pass
// Bloom = expensive
// DOF = very expensive
// Mobile = disable or reduce
// Measure with renderer.info
```
