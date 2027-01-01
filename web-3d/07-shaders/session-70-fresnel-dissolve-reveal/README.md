# جلسهٔ ۷۰ — Fresnel، Dissolve و Reveal Effects

## اهداف

- Fresnel effect برای rim lighting.
- Dissolve effect برای destruction/transition.
- Reveal effect برای scanline/gradient reveal.
- Parameter validation.

## پیش‌نیاز

جلسهٔ ۶۶ (onbeforecompile-extend), جلسهٔ ۶۵ (uniforms-attributes-varyings)

## مدت

۱٫۵ ساعت

## تئوری

### Fresnel Effect

Light grazing surfaces — rim lighting:

```glsl
// Vertex
varying vec3 vViewPosition;
varying vec3 vNormalW;
vViewPosition = -mvPosition.xyz;
vNormalW = normalize(transformedNormal);

// Fragment
varying vec3 vViewPosition;
varying vec3 vNormalW;
uniform vec3 fresnelColor;
uniform float fresnelPower;

float fresnel = pow(1.0 - abs(dot(normalize(vViewPosition), normalize(vNormalW))), fresnelPower);
totalEmissiveRadiance += fresnelColor * fresnel;
```

- `fresnelPower`: Higher = tighter rim, Lower = wider glow
- `fresnelColor`: Color of rim light

### Dissolve Effect

Object disintegrates with noise pattern:

```glsl
// Requires noise texture (dissolveMap)
uniform sampler2D dissolveMap;
uniform float dissolveProgress; // 0-1
uniform vec3 dissolveEdgeColor;
uniform float dissolveEdgeWidth;

float noise = texture2D(dissolveMap, vUv).r;
if (noise < dissolveProgress) discard;

// Edge glow
float edge = 1.0 - smoothstep(0.0, dissolveEdgeWidth, abs(noise - dissolveProgress));
diffuseColor.rgb = mix(diffuseColor.rgb, dissolveEdgeColor, edge);
```

### Reveal Effect

Scanline/gradient reveal:

```glsl
uniform float revealProgress; // 0-1
uniform vec3 revealColor;
uniform float revealSoftness;

float edge = smoothstep(revealProgress - revealSoftness, revealProgress + revealSoftness, vUv.y);
if (edge < 0.5) discard;
diffuseColor.rgb = mix(diffuseColor.rgb, revealColor, edge * 0.5);
```

## کد مهم

```ts
// Fresnel
const fresnel = createFresnelEffect({
  color: [1, 0.5, 0],
  power: 3,
});

// Dissolve
const dissolve = createDissolveEffect({
  progress: 0.5,
  edgeColor: [1, 0, 0],
  edgeWidth: 0.1,
});

// Reveal
const reveal = createRevealEffect({
  progress: 0.5,
  color: [0, 1, 0],
  softness: 0.1,
});
```

## اشتباهات رایج

- ❌ Fresnel power too high → invisible effect.
- ❌ Dissolve without noise texture → uniform dissolve.
- ❌ Edge width too wide → blurry transition.
- ❌ Not updating progress uniform → static effect.

## Design Notes

- Fresnel = energy/alien/sci-fi look.
- Dissolve = destruction, transition, magic.
- Reveal = loading, transition, focus.
- Edge glow = visual feedback.
- Animate progress = dynamic effects.

## جمع‌بندی

- Fresnel = rim lighting based on view angle.
- Dissolve = noise-based destruction.
- Reveal = gradient/scanline reveal.
- All use uniforms for animation.
- Combine with onBeforeCompile for built-in materials.

## جلسهٔ بعد

جلسهٔ ۷۱ — Procedural Textures.

## لینک‌ها

- جلسهٔ ۶۶ — onbeforecompile-extend
- جلسهٔ ۶۷ — noise-functions
- جلسهٔ ۶۸ — sdf-gradients
