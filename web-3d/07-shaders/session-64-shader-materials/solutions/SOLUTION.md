# راه‌حل تمرین‌های جلسهٔ ۶۴

## ۱. Comparison

```ts
// ShaderMaterial: auto attributes/uniforms
// RawShaderMaterial: manual everything
```

## ۲. Basic shader

```ts
const mat = new THREE.ShaderMaterial({
  vertexShader: `
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    precision mediump float;
    void main() { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }
  `
});
```

## ۳. Raw shader

```ts
const mat = new THREE.RawShaderMaterial({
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
    void main() { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }
  `,
  uniforms: {
    modelViewMatrix: { value: new THREE.Matrix4() },
    projectionMatrix: { value: new THREE.Matrix4() }
  }
});
```

## ۴. Custom uniform

```ts
uniforms: {
  time: { value: 0 }
}
// In animate loop
material.uniforms.time.value = clock.getElapsedTime();
```

## ۵. Custom attribute

```ts
// RawShaderMaterial only
attributes: {
  aCustom: { value: new Float32Array([...]) }
}
// Vertex shader
attribute float aCustom;
```

## ۶. GLSL ES 3.0

```glsl
#version 300 es
in vec3 position;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

## ۷. Switching

```ts
// Same shader code, different material type
// ShaderMaterial adds prefixes automatically
// RawShaderMaterial requires manual prefixes
```

## ۸. Performance

```ts
// RawShaderMaterial may be slightly faster (less prefix overhead)
// But difference is negligible for most cases
// Bottleneck is usually fragment shader complexity
```
