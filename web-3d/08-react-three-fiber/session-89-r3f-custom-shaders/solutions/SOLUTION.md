# راه‌حل تمرین‌های جلسهٔ ۸۹

## ۱. Basic ShaderMaterial

```tsx
const material = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 } },
  vertexShader: `void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `void main() { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }`,
});
```

## ۲. Uniform update

```tsx
useFrame((state) => {
  material.uniforms.uTime.value = state.clock.elapsedTime;
});
```

## ۳. onBeforeCompile

```tsx
mat.onBeforeCompile = (shader) => {
  shader.uniforms.uTime = { value: 0 };
  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `#include <begin_vertex>
     transformed.y += sin(position.x * 10.0 + uTime) * 0.1;`
  );
};
```

## ۴. Custom attributes

```tsx
const geo = new THREE.PlaneGeometry(2, 2, 32, 32);
const count = geo.attributes.position.count;
const custom = new Float32Array(count);
for (let i = 0; i < count; i++) custom[i] = Math.random();
geo.setAttribute('aCustom', new THREE.BufferAttribute(custom, 1));
```

## ۵. Gradient shader

```glsl
uniform vec3 uColor1;
uniform vec3 uColor2;
varying vec2 vUv;
void main() {
  vec3 color = mix(uColor1, uColor2, vUv.x);
  gl_FragColor = vec4(color, 1.0);
}
```

## ۶. Fresnel

```glsl
uniform vec3 uColor;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  float fresnel = pow(1.0 - dot(normalize(vNormal), normalize(vViewDir)), 3.0);
  gl_FragColor = vec4(uColor * fresnel, 1.0);
}
```

## ۷. Shader composition

```ts
function composeShader(base: string, prepend: string, append: string) {
  return `${prepend}\n${base}\n${append}`;
}
```

## ۸. Optimization

```glsl
// Use precision
precision highp float;
// Minimize uniforms
// Use varyings instead of attributes
// Avoid expensive operations
```
