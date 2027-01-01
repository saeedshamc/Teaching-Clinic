# جلسهٔ ۸۹ — R3F Custom Shaders

## اهداف

- ShaderMaterial در React Three Fiber.
- onBeforeCompile برای extend کردن built-in materials.
- Custom uniforms و attributes.
- Shader composition و chunk system.

## پیش‌نیاز

جلسهٔ ۸۸ (r3f-events-interaction), جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۷۱ (procedural-textures), جلسهٔ ۷۴ (shader-debugging)

## مدت

۱٫۵ ساعت

## تئوری

### ShaderMaterial در R3F

```tsx
function CustomShaderMesh() {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#ff0000') },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float wave = sin(vUv.x * 10.0 + uTime) * 0.5 + 0.5;
        gl_FragColor = vec4(uColor * wave, 1.0);
      }
    `,
  }), []);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}
```

### onBeforeCompile — Extend Built-in Materials

```tsx
function ExtendMaterial() {
  const material = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({ color: '#ff0000' });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = { value: 0 };
      
      // Inject custom code
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         transformed.y += sin(position.x * 10.0 + uTime) * 0.1;`
      );
      
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         totalEmissiveRadiance += vec3(0.0, 0.1, 0.0) * sin(uTime);`
      );
      
      // Store reference for updates
      mat.userData.shader = shader;
    };
    return mat;
  }, []);

  useFrame((state) => {
    if (material.userData.shader) {
      material.userData.shader.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh material={material}>
      <boxGeometry />
    </mesh>
  );
}
```

### Injection Points

| Chunk | Location | Use Case |
|---|---|---|
| `begin_vertex` | After vertex position | Displace vertices |
| `project_vertex` | After projection | Modify clip space |
| `begin_fragment` | Start of fragment | Custom varyings |
| `emissivemap_fragment` | Emissive calculation | Glow effects |
| `map_fragment` | Texture sampling | Custom UV |

### Custom Attributes

```tsx
// BufferGeometry with custom attribute
const geometry = useMemo(() => {
  const geo = new THREE.PlaneGeometry(2, 2, 32, 32);
  const count = geo.attributes.position.count;
  const customAttr = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    customAttr[i] = Math.random();
  }
  geo.setAttribute('aCustom', new THREE.BufferAttribute(customAttr, 1));
  return geo;
}, []);

// Shader uses it
vertexShader: `
  attribute float aCustom;
  varying float vCustom;
  void main() {
    vCustom = aCustom;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
```

### Uniform Updates

```tsx
// Update uniform every frame
useFrame((state) => {
  material.uniforms.uTime.value = state.clock.elapsedTime;
});

// Or use useThree for camera uniforms
const { camera } = useThree();
useFrame(() => {
  material.uniforms.uCameraPosition.value.copy(camera.position);
});
```

## کد مهم

```tsx
// Gradient shader component
function GradientMesh() {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color('#ff0000') },
      uColor2: { value: new THREE.Color('#0000ff') },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float t = vUv.x + sin(uTime * 0.5) * 0.1;
        vec3 color = mix(uColor1, uColor2, t);
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  }), []);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return <mesh material={material}><planeGeometry args={[2, 2]} /></mesh>;
}
```

## اشتباهات رایج

- ❌ Not updating uniforms → static shader.
- ❌ Missing varyings → black screen.
- ❌ Wrong injection point → shader compile error.
- ❌ Not memoizing material → recreate every render.
- ❌ Forgetting `projectionMatrix * modelViewMatrix` → wrong position.

## Design Notes

- ShaderMaterial = full control.
- onBeforeCompile = extend built-in.
- Uniforms = dynamic parameters.
- Injection points = shader chunks.
- Attributes = per-vertex data.

## جمع‌بندی

- ShaderMaterial = custom vertex/fragment.
- onBeforeCompile = extend standard materials.
- Uniforms = update every frame.
- Injection points = shader chunks.
- Attributes = custom vertex data.

## جلسهٔ بعد

جلسهٔ ۹۰ — R3F Testing (آخر R3F II).

## لینک‌ها

- جلسهٔ ۸۸ — r3f-events-interaction
- جلسهٔ ۶۳ — glsl-fundamentals
- جلسهٔ ۷۱ — procedural-textures
- جلسهٔ ۷۴ — shader-debugging
- جلسهٔ ۷۸ — drei-helpers
