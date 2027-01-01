# جلسهٔ ۶۳ — GLSL Fundamentals

## اهداف

- GLSL language structure.
- Vertex vs fragment shaders.
- Built-in types و functions.
- Shader compilation pipeline.

## پیش‌نیاز

جلسهٔ ۱۵ (geometries), جلسهٔ ۱۶ (materials)

## مدت

۱٫۵ ساعت

## تئوری

### Shader Pipeline

```
Vertex Shader → Rasterizer → Fragment Shader → Output
     ↓              ↓              ↓
  Per-vertex    Per-pixel    Per-pixel
```

### GLSL Types

```glsl
// Scalars
float, int, bool

// Vectors
vec2, vec3, vec4
ivec2, ivec3, ivec4
bvec2, bvec3, bvec4

// Matrices
mat2, mat3, mat4

// Samplers
sampler2D, samplerCube, sampler3D
```

### Vertex Shader

```glsl
// Runs once per vertex
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

varying vec3 vNormal;
varying vec2 vUv;

void main() {
  vNormal = normalMatrix * normal;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

### Fragment Shader

```glsl
// Runs once per pixel
precision mediump float;

varying vec3 vNormal;
varying vec2 vUv;

uniform vec3 color;
uniform sampler2D map;

void main() {
  vec4 texColor = texture2D(map, vUv);
  gl_FragColor = texColor * color;
}
```

### Built-in Functions

```glsl
// Math
sin(), cos(), tan(), pow(), sqrt(), abs(), floor(), ceil(), fract(), mod()

// Vector
length(), distance(), dot(), cross(), normalize(), reflect()

// Matrix
matrixCompMult(), inverse(), transpose()

// Texture
texture2D(), textureCube()
```

## کد مهم

```ts
// Validate GLSL
const result = checkGLSL(shaderCode, "fragment");
if (!result.valid) {
  console.error(result.issues);
}

// Get shader info
const info = getShaderInfo("vertex");
// { purpose: "...", inputs: [...], outputs: [...], runsPerVertex: true }
```

## اشتباهات رایج

- ❌ Missing precision in fragment shader.
- ❌ Wrong varying types between shaders.
- ❌ Unbalanced braces/parentheses.
- ❌ Using vertex-only functions in fragment.

## Design Notes

- Vertex shader = geometry processing.
- Fragment shader = color computation.
- Varyings = interpolate vertex → fragment.
- Precision matters for performance.
- Keep shaders simple — complex = slow.

## جمع‌بندی

- GLSL = C-like shading language.
- Vertex + fragment = complete shader.
- Types: float, vec, mat, sampler.
- Functions: math, vector, matrix, texture.

## جلسهٔ بعد

جلسهٔ ۶۴ — ShaderMaterial & RawShaderMaterial.

## لینک‌ها

- جلسهٔ ۱۶ — materials-intro
- جلسهٔ ۰۵ — rendering-pipeline
- جلسهٔ ۰۴ — coordinate-systems-vectors
