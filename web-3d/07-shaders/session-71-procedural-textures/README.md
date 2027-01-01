# جلسهٔ ۷۱ — Procedural Textures

## اهداف

- تولید textureهای procedural در shader.
- Checkerboard, stripes, gradient, noise, marble, wood.
- JS reference implementations.
- Shader chunk generation.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۶۷ (noise-functions)

## مدت

۱٫۵ ساعت

## تئوری

### Procedural Texture Types

| Type | Formula | Use Case |
|---|---|---|
| Checkerboard | `step(0.5, fract(uv.x*scale) + fract(uv.y*scale))` | Testing, grids |
| Stripes | `step(0.5, fract(dot(uv, dir) * freq))` | Patterns, warnings |
| Gradient | `mix(c1, c2, uv.x)` | Backgrounds |
| Noise | `fbm(uv * scale)` | Organic textures |
| Marble | `sin(uv.x * freq + fbm(uv) * amp)` | Stone, fabric |
| Wood | `sin(uv.x * freq + fbm(uv.y) * amp)` | Wood grain |
| Bricks | `brickPattern(uv, size, mortar)` | Walls |

### GLSL Examples

```glsl
// Checkerboard
float checkerboard(vec2 uv, float scale) {
  vec2 grid = fract(uv * scale);
  return step(0.5, grid.x + grid.y);
}

// Stripes
float stripes(vec2 uv, float frequency, float angle) {
  vec2 dir = vec2(cos(angle), sin(angle));
  return step(0.5, fract(dot(uv, dir) * frequency));
}

// Gradient
vec3 gradient(vec2 uv, vec3 c1, vec3 c2, vec3 c3) {
  float t = uv.x;
  if (t < 0.5) return mix(c1, c2, t * 2.0);
  return mix(c2, c3, (t - 0.5) * 2.0);
}
```

### Usage in Fragment Shader

```glsl
varying vec2 vUv;

void main() {
  // Procedural texture
  float pattern = checkerboard(vUv, 10.0);
  vec3 color = mix(vec3(0.0), vec3(1.0), pattern);
  
  gl_FragColor = vec4(color, 1.0);
}
```

## کد مهم

```ts
// Generate shader chunk
const shader = generateProceduralShader({
  type: "checkerboard",
  scale: 10,
});

// JS reference for testing
const value = checkerboardJS(0.5, 0.5, 10);
```

## اشتباهات رایج

- ❌ Scale too high → aliasing/moiré.
- ❌ Scale too low → blurry patterns.
- ❌ Not using vUv → wrong coordinates.
- ❌ Complex patterns → slow on mobile.

## Design Notes

- Procedural = infinite resolution, no texture files.
- Generated = consistent, parameterizable.
- Scale = pattern density.
- Frequency = stripe/wave density.
- Colors = customizable palettes.

## جمع‌بندی

- Procedural textures = shader-generated patterns.
- Many types: checkerboard, stripes, gradient, marble, wood.
- JS reference = test before GPU.
- Shader chunks = reusable code.
- Scale/frequency = pattern control.

## جلسهٔ بعد

جلسهٔ ۷۲ — Custom Post-Processing Shaders.

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۶۷ — noise-functions
- جلسهٔ ۳۲ — post-processing-intro
