# راه‌حل تمرین‌های جلسهٔ ۶۵

## ۱. Data flow

```
Attribute → Vertex Shader → Varying → Fragment Shader → Output
Uniform ───────────────────────────────────────────────→ Both
```

## ۲. Custom attribute

```ts
const colors = [];
for (let i = 0; i < vertexCount; i++) {
  colors.push(Math.random(), Math.random(), Math.random());
}
geometry.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(colors), 3));
```

```glsl
attribute vec3 aColor;
varying vec3 vColor;
vColor = aColor;
```

## ۳. Uniform animation

```ts
uniforms: { time: { value: 0 } }
// In animate
material.uniforms.time.value = clock.getElapsedTime();
```

## ۴. Varying interpolation

```glsl
// Vertex
varying float vHeight;
vHeight = position.y;

// Fragment
varying float vHeight;
vec3 color = mix(vec3(0,0,1), vec3(1,0,0), vHeight);
```

## ۵. Instanced attribute

```ts
const offsets = new Float32Array(instanceCount * 3);
mesh.geometry.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
```

```glsl
attribute vec3 aOffset;
vec3 transformed = position + aOffset;
```

## ۶. Consistency

```ts
const result = checkShaderConsistency(vertexShader, fragmentShader);
if (!result.valid) console.error(result.issues);
```

## ۷. Data packing

```ts
// Pack multiple values into single attribute
// e.g., vec4 = position.xy + uv.xy
const packed = new Float32Array(vertexCount * 4);
// ... pack data ...
geometry.setAttribute('aPacked', new THREE.BufferAttribute(packed, 4));
```

## ۸. Dynamic attributes

```ts
// Update attribute values
const attr = geometry.getAttribute('aDynamic');
attr.array[i] = newValue;
attr.needsUpdate = true;
```
