# جلسهٔ ۶۷ — Noise Functions

## اهداف

- Value noise, Perlin noise, Simplex noise.
- FBM (fractal Brownian motion).
- Noise در shaderها.
- Terrain, clouds, textures.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۶۵ (uniforms-attributes-varyings)

## مدت

۱٫۵ ساعت

## تئوری

### Noise Types

| Type | Cost | Quality | Use Case |
|---|---|---|---|
| Value | Low | Good | Organic textures |
| Perlin | Medium | Good | Classic noise |
| Simplex | Medium | Best | Natural phenomena |
| Cellular/Voronoi | High | Good | Cracks, cells |
| FBM | High | Best | Terrain, clouds |

### Hash Function

```glsl
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
```

### Value Noise

```glsl
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f); // smoothstep

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
```

### FBM

```glsl
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * valueNoise(p * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }

  return value;
}
```

### Simplex Noise

```glsl
// Stefan Gustavson's simplex noise
// (see src/noise.ts for full implementation)
float snoise(vec2 v) {
  // ... complex implementation
  return noise_value;
}
```

## کد مهم

```ts
// Generate noise chunk for shader
const noiseChunk = generateNoiseChunk("fbm");

// Use in shader
const fragmentShader = `
  ${noiseChunk}
  varying vec2 vUv;
  void main() {
    float n = fbm(vUv * 10.0);
    gl_FragColor = vec4(n, n, n, 1.0);
  }
`;
```

## اشتباهات رایج

- ❌ Too many octaves → slow.
- ❌ Wrong frequency → too detailed or too smooth.
- ❌ Not normalizing → values outside [0,1].
- ❌ Using noise for everything → overuse looks artificial.

## Design Notes

- FBM = most versatile — terrain, clouds, textures.
- Simplex = best quality — but more complex.
- Value noise = fast — good for simple effects.
- Octaves = detail levels — 3-5 typical.
- Frequency = scale — higher = more detail.

## جمع‌بندی

- Noise = procedural randomness.
- FBM = layered noise for natural look.
- Simplex = best quality, more complex.
- Value = fast, good for simple effects.
- Use noise for terrain, clouds, textures, effects.

## جلسهٔ بعد

جلسهٔ ۶۸ — SDF و Gradients.

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۶۶ — onbeforecompile-extend
- جلسهٔ ۶۱ — texture-painting-detail
