# جلسهٔ ۶۵ — Uniforms، Attributes و Varyings

## اهداف

- Data flow در shaderها: attribute → vertex → varying → fragment.
- Uniform types و value types.
- Custom attributes برای BufferGeometry.
- Shader consistency checking.

## پیش‌نیاز

جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۶۴ (shader-materials)

## مدت

۱٫۵ ساعت

## تئوری

### Data Flow

```
Attributes (per-vertex) → Vertex Shader → Varyings → Fragment Shader
Uniforms (per-draw-call) ──────────────────────────────→ Both shaders
```

### Attributes

Per-vertex data از geometry:

```ts
// Standard attributes
position, normal, uv

// Custom attributes
geometry.setAttribute('aCustom', new BufferAttribute(data, 3));
```

```glsl
// Vertex shader
attribute vec3 aCustom;
varying vec3 vCustom;
void main() {
  vCustom = aCustom;
  gl_Position = ...;
}
```

### Uniforms

Global constants per draw call:

```ts
uniforms: {
  time: { value: 0 },
  color: { value: new THREE.Color(1, 0, 0) },
  map: { value: texture }
}
```

```glsl
// Both shaders can use uniforms
uniform float time;
uniform vec3 color;
uniform sampler2D map;
```

### Varyings

Interpolated data vertex → fragment:

```glsl
// Vertex shader — output
varying vec3 vNormal;
vNormal = normalMatrix * normal;

// Fragment shader — input
varying vec3 vNormal;
void main() {
  float diff = max(dot(normalize(vNormal), lightDir), 0.0);
}
```

### Consistency Rules

- Vertex `varying` declarations must match fragment `varying` declarations
- Same name, same type
- Vertex writes, fragment reads

## کد مهم

```ts
// Add custom attribute
addCustomAttribute(geometry, 'aCustom', values, 3);

// Check consistency
const result = checkShaderConsistency(vertexShader, fragmentShader);
```

## اشتباهات رایج

- ❌ Varying mismatch بین vertex و fragment.
- ❌ Attribute در fragment shader (not allowed).
- ❌ Uniform type mismatch (float vs vec3).
- ❌ Forgetting to update uniform values per frame.

## Design Notes

- Attributes = per-vertex data (static).
- Uniforms = global data (dynamic).
- Varyings = interpolated data (automatic).
- Keep varyings minimal — bandwidth cost.
- Update uniforms efficiently — batch changes.

## جمع‌بندی

- Attributes: per-vertex, vertex shader only.
- Uniforms: per-draw-call, both shaders.
- Varyings: interpolated, vertex→fragment.
- Consistency between shaders = critical.

## جلسهٔ بعد

جلسهٔ ۶۶ — onBeforeCompile: Extend Built-in Materials.

## لینک‌ها

- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۶۴ — shader-materials
- جلسهٔ ۱۵ — geometries-buffergeometry
