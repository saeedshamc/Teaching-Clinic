# جلسهٔ ۶۴ — ShaderMaterial و RawShaderMaterial

## اهداف

- تفاوت ShaderMaterial و RawShaderMaterial.
- Three.js shader prefixes.
- Uniform management.
- When to use each.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals)

## مدت

۱٫۵ ساعت

## تئوری

### ShaderMaterial

```ts
const material = new THREE.ShaderMaterial({
  vertexShader: `
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    precision mediump float;
    void main() {
      gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
    }
  `,
  uniforms: {
    time: { value: 0 }
  }
});
```

Three.js automatically adds:
- `position`, `normal`, `uv` attributes
- `modelViewMatrix`, `projectionMatrix`, `normalMatrix` uniforms
- `cameraPosition` uniform
- Precision qualifiers
- `#define` macros

### RawShaderMaterial

```ts
const material = new THREE.RawShaderMaterial({
  vertexShader: `
    attribute vec3 position;
    uniform mat4 modelViewMatrix;
    uniform mat4 projectionMatrix;
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    precision mediump float;
    void main() {
      gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
    }
  `,
  uniforms: {
    modelViewMatrix: { value: new THREE.Matrix4() },
    projectionMatrix: { value: new THREE.Matrix4() }
  }
});
```

No automatic prefixes — full control.

### Comparison

| Feature | ShaderMaterial | RawShaderMaterial |
|---|---|---|
| Built-in attributes | ✅ position, normal, uv | ❌ Must declare |
| Built-in uniforms | ✅ All matrices | ❌ Must declare |
| Precision | ✅ Auto | ❌ Must declare |
| Custom attributes | ⚠️ Limited | ✅ Full control |
| GLSL ES 3.0 | ⚠️ Limited | ✅ Full support |
| Boilerplate | Low | High |

### When to Use

- **ShaderMaterial**: Most cases — built-in lighting, post-processing, effects
- **RawShaderMaterial**: Custom vertex formats, GLSL ES 3.0, non-standard pipelines

## کد مهم

```ts
// Check if RawShaderMaterial needed
const result = needsRawShaderMaterial(shaderCode);
if (result.needsRaw) {
  console.log("Reasons:", result.reasons);
}
```

## اشتباهات رایج

- ❌ Forgetting precision in RawShaderMaterial fragment.
- ❌ Not declaring uniforms in RawShaderMaterial.
- ❌ Using ShaderMaterial for custom attributes.
- ❌ Mixing up attribute/uniform declarations.

## Design Notes

- ShaderMaterial = convenience, less control.
- RawShaderMaterial = control, more boilerplate.
- Most web shaders → ShaderMaterial.
- Advanced/custom pipelines → RawShaderMaterial.

## جمع‌بندی

- ShaderMaterial adds Three.js boilerplate.
- RawShaderMaterial gives full GLSL control.
- Choose based on needs: convenience vs control.
- Uniforms work the same in both.

## جلسهٔ بعد

جلسهٔ ۶۵ — Uniforms, Attributes, Varyings.

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۱۶ — materials-intro
- جلسهٔ ۰۵ — rendering-pipeline
