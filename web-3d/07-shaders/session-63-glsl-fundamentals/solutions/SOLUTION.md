# راه‌حل تمرین‌های جلسهٔ ۶۳

## ۱. Validation

```ts
const result = checkGLSL(shaderCode, "fragment");
console.log(result.valid, result.issues);
```

## ۲. Shader info

```ts
const vertexInfo = getShaderInfo("vertex");
const fragmentInfo = getShaderInfo("fragment");
// vertex: runsPerVertex=true, outputs gl_Position
// fragment: runsPerVertex=false, outputs gl_FragColor
```

## ۳. Gradient shader

```glsl
// Fragment
varying vec2 vUv;
void main() {
  vec3 color = mix(vec3(1,0,0), vec3(0,0,1), vUv.y);
  gl_FragColor = vec4(color, 1.0);
}
```

## ۴. Varying

```glsl
// Vertex
varying float vHeight;
vHeight = position.y;

// Fragment
varying float vHeight;
void main() {
  gl_FragColor = vec4(vHeight, 0, 0, 1);
}
```

## ۵. Lighting

```glsl
// Fragment
varying vec3 vNormal;
varying vec3 vPosition;
uniform vec3 lightDir;
uniform vec3 lightColor;
void main() {
  float diff = max(dot(normalize(vNormal), normalize(lightDir)), 0.0);
  vec3 color = diff * lightColor;
  gl_FragColor = vec4(color, 1.0);
}
```

## ۶. Texture

```glsl
uniform sampler2D map;
varying vec2 vUv;
void main() {
  vec4 tex = texture2D(map, vUv);
  gl_FragColor = tex;
}
```

## ۷. Debugging

```glsl
// Visualize normal
varying vec3 vNormal;
void main() {
  gl_FragColor = vec4(vNormal * 0.5 + 0.5, 1.0);
}
```

## ۸. Performance

```glsl
// Simple = fast
// Complex = slow
// Test with different loop counts, noise octaves, etc.
```
