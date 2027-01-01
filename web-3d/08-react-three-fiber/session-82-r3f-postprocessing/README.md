# جلسهٔ ۸۲ — R3F Postprocessing

## اهداف

- @react-three/postprocessing برای effects.
- EffectComposer و effects: Bloom, DOF, Vignette, etc.
- Performance optimization.
- Mobile considerations.

## پیش‌نیاز

جلسهٔ ۷۷ (r3f-fundamentals), جلسهٔ ۳۲ (post-processing-intro), جلسهٔ ۷۲ (custom-postprocessing)

## مدت

۱٫۵ ساعت

## تئوری

### EffectComposer Setup

```tsx
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

<Canvas>
  <mesh>...</mesh>
  <EffectComposer>
    <Bloom intensity={0.5} luminanceThreshold={0.2} mipmapBlur />
    <Vignette offset={0.3} darkness={0.7} />
  </EffectComposer>
</Canvas>
```

### Available Effects

| Effect | Props | Cost |
|---|---|---|
| Bloom | intensity, luminanceThreshold, mipmapBlur | Medium |
| DepthOfField | focusDistance, focalLength, bokehScale | High |
| Noise | premultiply | Low |
| Vignette | offset, darkness | Low |
| ChromaticAberration | offset | Low |
| BrightnessContrast | brightness, contrast | Low |
| HueSaturation | hue, saturation | Low |
| Glitch | delay, duration, strength | Low |
| Pixelation | granularity | Low |
| Scanline | density | Low |

### With SMAA

```tsx
import { EffectComposer, SMAA, Bloom } from '@react-three/postprocessing';

<EffectComposer multisampling={0}>
  <SMAA />
  <Bloom intensity={0.5} />
</EffectComposer>
```

### Performance Optimization

```tsx
// Disable on mobile
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

<Canvas>
  <mesh>...</mesh>
  {!isMobile && (
    <EffectComposer>
      <Bloom intensity={0.5} />
      <Vignette />
    </EffectComposer>
  )}
</Canvas>
```

## کد مهم

```tsx
// Multiple effects
<EffectComposer>
  <Bloom intensity={0.5} luminanceThreshold={0.2} mipmapBlur />
  <DepthOfField focusDistance={0} focalLength={0.02} bokehScale={2} />
  <Vignette offset={0.3} darkness={0.7} />
  <Noise premultiply />
</EffectComposer>

// With custom shader pass
import { ShaderPass } from 'postprocessing';
<EffectComposer>
  <ShaderPass shader={CustomShader} />
</EffectComposer>
```

## اشتباهات رایج

- ❌ Too many effects → performance issues.
- ❌ DepthOfField on mobile → very slow.
- ❌ Not using mipmapBlur → slow Bloom.
- ❌ MSAA + SMAA → double cost.

## Design Notes

- Postprocessing = screen-space effects.
- Each effect = render pass = cost.
- Bloom = glow, popular but expensive.
- DOF = depth blur, cinematic but heavy.
- Mobile = disable or reduce effects.

## جمع‌بندی

- @react-three/postprocessing = easy effects.
- EffectComposer = pipeline.
- Bloom/DOF = expensive, use carefully.
- Mobile = disable or reduce.
- SMAA = better performance than MSAA.

## جلسهٔ بعد

جلسهٔ ۸۳ — Suspense & Loading UX.

## لینک‌ها

- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۷۲ — custom-postprocessing
- جلسهٔ ۳۲ — post-processing-intro
