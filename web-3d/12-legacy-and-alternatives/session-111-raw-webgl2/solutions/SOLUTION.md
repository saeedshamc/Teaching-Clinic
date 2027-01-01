# راه‌حل تمرین‌های جلسهٔ ۱۱۱

## ۱. Triangle

```ts
const positions = new Float32Array([-0.5,-0.5,0, 0.5,-0.5,0, 0,0.5,0]);
const vao = gl.createVertexArray();
gl.bindVertexArray(vao);
const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
gl.drawArrays(gl.TRIANGLES, 0, 3);
```

## ۲. Mat4 translate

```ts
const m = mat4Identity();
m[12] = 4; // x offset
m[13] = 5; // y offset
m[14] = 6; // z offset
// transformPoint(m, vec3(1,2,3)) → vec3(5,7,9)
```

## ۳. Perspective

```ts
const proj = mat4Perspective(Math.PI/4, 1.0, 0.1, 100);
const p = transformPoint(proj, vec3(0, 0, -5)); // in front of camera
// w = -z → perspective divide
```

## ۴. LookAt

```ts
const view = mat4LookAt(vec3(0,0,5), vec3(0,0,0), vec3(0,1,0));
// camera at z=5 looking at origin
```

## ۵. Colored triangle

```glsl
layout(location = 2) in vec3 aColor;
out vec3 vColor;
void main() { vColor = aColor; gl_Position = vec4(aPosition, 1.0); }
```

## ۶. Rotation

```ts
function mat4RotateY(angle: number): Mat4 {
  const m = mat4Identity();
  const c = Math.cos(angle), s = Math.sin(angle);
  m[0] = c; m[2] = -s;
  m[8] = s; m[10] = c;
  return m;
}
```

## ۷. Mini renderer

```ts
// For each box:
// - Create VAO with positions/normals
// - Set uniforms (model, view, projection, light)
// - drawElements
// Repeat for all objects
```

## ۸. WebGL1/2 compat

```glsl
#ifdef GL_ES_300
#version 300 es
#define attribute in
#define varying out
#else
#version 100
#endif
```
