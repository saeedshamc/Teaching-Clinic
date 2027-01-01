# جلسهٔ ۶۹ — Distortions و Wave Effects (پایان فاز ۵)

## اهداف

- Vertex displacement effects.
- Wave types: sine, noise, radial, directional.
- Ripple effects.
- Flag/wave effects برای planes.
- Performance considerations.

## پیش‌نیاز

جلسهٔ ۶۶ (onbeforecompile-extend), جلسهٔ ۶۷ (noise-functions)

## مدت

۱٫۵ ساعت

## تئوری

### Wave Types

| Type | Formula | Use Case |
|---|---|---|
| Sine | `sin(x * freq + time * speed) * amp` | Gentle waves |
| Noise | `fbm(xz * scale + time) * amp` | Organic waves |
| Radial | `sin(dist * freq - time * speed) * amp` | Ripples from center |
| Directional | `sin(dot(xz, dir) * freq + time) * amp` | Directional waves |

### Vertex Displacement

```glsl
// In vertex shader, after begin_vertex
#include <begin_vertex>
uniform float uTime;
transformed.y += sin(position.x * 5.0 + uTime * 2.0) * 0.1;
```

### Ripple Effect

```glsl
uniform float uTime;
vec3 center = vec3(0.0, 0.0, 0.0);
float dist = distance(position, center);
float ripple = sin(dist * 10.0 - uTime * 5.0);
transformed.y += ripple * 0.1 * exp(-dist * 0.5); // Decay with distance
```

### Flag Wave

```glsl
// Plane with free edge
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 pos = position;
  float edge = uv.x; // 0 at pole, 1 at free edge
  pos.z += sin(uv.x * 3.14159 + uTime * 3.0) * 0.2 * edge;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

### Distortion Types

| Type | Location | Effect |
|---|---|---|
| Vertex | `begin_vertex` | Geometry displacement |
| Normal | `beginnormal_vertex` | Surface detail |
| UV | `map_fragment` | Texture distortion |
| Color | `color_fragment` | Color effects |

## کد مهم

```ts
// Create wave shader
const waveShader = createWaveShader({
  type: "sine",
  amplitude: 0.1,
  frequency: 5,
  speed: 2,
});

// Create ripple
const rippleShader = createRippleShader({
  center: [0, 0, 0],
  speed: 2,
  frequency: 5,
  amplitude: 0.1,
});

// Create flag wave
const flag = createFlagWave({
  amplitude: 0.2,
  frequency: 2,
  speed: 3,
});
```

## اشتباهات رایج

- ❌ Too much geometry → need high segments for smooth waves.
- ❌ Amplitude too high → unrealistic distortion.
- ❌ Frequency too high → aliasing/moiré.
- ❌ Not updating time uniform → static waves.

## Design Notes

- Vertex displacement = geometry deformation.
- Wave amplitude = subtle for realism.
- Frequency = balance detail vs performance.
- Time uniform = animation.
- Edge falloff = natural wave decay.

## جمع‌بندی

- Wave types برای different effects.
- Vertex displacement = geometry changes.
- Ripple = expanding waves from point.
- Flag = edge-based wave.
- Performance = geometry segments + shader complexity.

## جلسهٔ بعد

جلسهٔ ۷۰ — ShaderMaterial Deep Dive (فاز ۶ — Shaders II).

## لینک‌ها

- جلسهٔ ۶۶ — onbeforecompile-extend
- جلسهٔ ۶۷ — noise-functions
- جلسهٔ ۶۸ — sdf-gradients
- جلسهٔ ۶۴ — shader-materials
