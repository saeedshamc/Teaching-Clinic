# جلسهٔ ۱۱۱ — Raw WebGL2

## اهداف

- درک آنچه Three.js/WebGPURenderer abstract می‌کند.
- WebGL2 API مستقیم: shaders, buffers, VAO, uniforms.
- GLSL ES 3.0 syntax.
- Mat4 و transform pipeline.

## پیش‌نیاز

جلسهٔ ۱۰۶ (webgpu-fundamentals)، جلسهٔ ۷۰ (shaders)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Raw WebGL2 یاد بگیریم؟

- **Debug**: وقتی Three.js خطا می‌دهد، باید WebGL2 را بفهمید.
- **Control**: برای کاربردهای خاص (نقشه‌های GIS، CAD) raw WebGL2 بهتر است.
- **Foundation**: WebGPU هم همین مفاهیم را دارد — فقط API مدرن‌تر.

### WebGL2 Pipeline

```
JS Code
  │
  ├─ createShader(VERTEX_SHADER) → compile
  ├─ createShader(FRAGMENT_SHADER) → compile
  ├─ createProgram → attach → link
  ├─ createBuffer → bufferData (vertices)
  ├─ createVertexArray → bind → vertexAttribPointer
  ├─ getUniformLocation → uniformMatrix4fv
  └─ drawArrays/drawElements
```

### GLSL ES 3.0

```glsl
#version 300 es                    // WebGL2 requires this
layout(location = 0) in vec3 aPos; // attribute → 'in'
out vec3 vColor;                   // varying → 'out'

void main() {
  gl_Position = vec4(aPos, 1.0);
  vColor = vec3(1.0, 0.0, 0.0);
}
```

تفاوت با WebGL1:
- `attribute` → `in`
- `varying` → `out` (vertex) / `in` (fragment)
- `gl_FragColor` → `out vec4 fragColor`
- `texture2D` → `texture`

### Mat4 Convention

WebGL از **column-major** استفاده می‌کند — برعکس ریاضی convention.

```ts
// Column-major: m[col*4 + row]
// m[0],m[4],m[8],m[12] = first column
```

### Minimal Triangle

```ts
const positions = new Float32Array([
  -0.5, -0.5, 0,  // vertex 0
   0.5, -0.5, 0,  // vertex 1
   0.0,  0.5, 0,  // vertex 2
]);

const vao = gl.createVertexArray();
gl.bindVertexArray(vao);
const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
```

## کد مهم

```ts
// Full pipeline in one function
function renderTriangle(gl: WebGL2RenderingContext) {
  // Shaders
  const program = createProgram(gl, vs, fs);
  gl.useProgram(program);

  // Geometry
  const vao = setupTriangle(gl);
  gl.bindVertexArray(vao);

  // Uniforms
  const mvp = computeMVP();
  gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uMVP'), false, mvp);

  // Draw
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
```

## چه چیزی Three.js انجام می‌دهد؟

| Raw WebGL2 | Three.js |
|---|---|
| `getContext('webgl2')` | `new WebGPURenderer()` |
| `compileShader` | Material system |
| `bufferData` | `BufferGeometry` |
| `vertexAttribPointer` | Auto attribute binding |
| `uniformMatrix4fv` | Matrix auto-update |
| `drawArrays` | `renderer.render()` |
| `getExtension` | Auto feature detection |

## اشتباهات رایج

- ❌ فراموش `#version 300 es` → shader compile error.
- ❌ `gl_Position` بدون w=1 → incorrect transform.
- ❌ `precision` فراموش در fragment → fragment shader fail.
- ❌ VAO bind نشود → attributes گم می‌شوند.
- ❌ `gl.clear` قبل از draw → صفحه خالی.

## Design Notes

- WebGL2 = low-level، کنترل کامل.
- Three.js = high-level، productive.
- برای یادگیری graphics = هر دو لازم.
- WebGPU = future، WebGL2 = present.

## جمع‌بندی

- WebGL2 = explicit GPU control.
- GLSL ES 3.0 = modern shader language.
- Mat4 = column-major transforms.
- VAO = vertex state encapsulation.
- Libraries = abstraction over boilerplate.

## جلسهٔ بعد

جلسهٔ ۱۱۲ — Three.js Legacy Migration.

## لینک‌ها

- جلسهٔ ۱۰۶ — webgpu-fundamentals
- جلسهٔ ۷۰ — fresnel-dissolve-reveal
- جلسهٔ ۱۰۷ — three-webgpurenderer
