# جلسهٔ ۶۶ — onBeforeCompile: Extend Built-in Materials

## اهداف

- `onBeforeCompile` برای extend کردن materials داخلی Three.js.
- Injection points در shader chunks.
- Common patterns: displacement, color, fresnel.
- Compatibility checks.

## پیش‌نیاز

جلسهٔ ۶۴ (shader-materials), جلسهٔ ۶۵ (uniforms-attributes-varyings)

## مدت

۱٫۵ ساعت

## تئوری

### onBeforeCompile

```ts
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });

material.onBeforeCompile = (shader) => {
  // Add custom uniforms
  shader.uniforms.time = { value: 0 };
  
  // Inject vertex code
  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `
    #include <begin_vertex>
    transformed.y += sin(time * 2.0) * 0.1;
    `
  );
  
  // Inject fragment code
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <color_fragment>',
    `
    #include <color_fragment>
    diffuseColor.rgb *= vec3(1.0, 0.5, 0.5);
    `
  );
};
```

### Injection Points

| Chunk | Location | Use Case |
|---|---|---|
| `begin_vertex` | Vertex | Displacement, deformation |
| `beginnormal_vertex` | Vertex | Normal modification |
| `color_fragment` | Fragment | Color tinting |
| `map_fragment` | Fragment | Texture modification |
| `normal_fragment_begin` | Fragment | Normal mapping |
| `emissivemap_fragment` | Fragment | Emissive effects |
| `roughnessmap_fragment` | Fragment | Roughness control |
| `metalnessmap_fragment` | Fragment | Metallic control |

### Common Patterns

#### Vertex Displacement

```glsl
#include <begin_vertex>
uniform float amplitude;
uniform float frequency;
transformed.y += sin(position.x * frequency) * amplitude;
```

#### Color Tinting

```glsl
#include <color_fragment>
uniform vec3 tintColor;
diffuseColor.rgb *= tintColor;
```

#### Fresnel Effect

```glsl
// Vertex
varying vec3 vViewPosition;
vViewPosition = -mvPosition.xyz;

// Fragment
varying vec3 vViewPosition;
varying vec3 vNormal;
float fresnel = pow(1.0 - dot(normalize(vViewPosition), normalize(vNormal)), 3.0);
totalEmissiveRadiance += fresnelColor * fresnel;
```

### Compatibility

- ✅ MeshStandardMaterial, MeshPhysicalMaterial, MeshLambertMaterial, MeshPhongMaterial
- ⚠️ PointsMaterial, LineBasicMaterial — limited chunks
- ❌ RawShaderMaterial — doesn't support onBeforeCompile

## کد مهم

```ts
// Extend material
const result = checkCompatibility(material);
if (result.compatible) {
  extendMaterial(material, {
    vertexShader: customVertexCode,
    fragmentShader: customFragmentCode,
    uniforms: { time: { value: 0 } }
  });
}
```

## اشتباهات رایج

- ❌ Wrong injection point → code doesn't run.
- ❌ Missing uniform declaration → shader compile error.
- ❌ Not setting needsUpdate → changes don't apply.
- ❌ Using onBeforeCompile on RawShaderMaterial.

## Design Notes

- onBeforeCompile = extend, not replace.
- Keep built-in lighting/shadows.
- Add custom effects on top.
- Injection points = surgical precision.
- Test compatibility before extending.

## جمع‌بندی

- onBeforeCompile extends built-in materials.
- Injection points = specific shader chunks.
- Common patterns: displacement, tint, fresnel.
- Check compatibility first.

## جلسهٔ بعد

جلسهٔ ۶۷ — Noise Functions.

## لینک‌ها

- جلسهٔ ۶۴ — shader-materials
- جلسهٔ ۶۵ — uniforms-attributes-varyings
- جلسهٔ ۲۹ — pbr-materials-deep
