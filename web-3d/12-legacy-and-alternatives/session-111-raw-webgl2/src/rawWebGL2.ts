// Raw WebGL2 — understand what libraries abstract away.
// Minimal software-model of the WebGL2 pipeline (testable in Node).

export interface Vec3 { x: number; y: number; z: number }
export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const sub = (a: Vec3, b: Vec3): Vec3 => vec3(a.x - b.x, a.y - b.y, a.z - b.z);
export const cross = (a: Vec3, b: Vec3): Vec3 => vec3(
  a.y * b.z - a.z * b.y,
  a.z * b.x - a.x * b.z,
  a.x * b.y - a.y * b.x,
);
export const normalize = (v: Vec3): Vec3 => {
  const l = Math.hypot(v.x, v.y, v.z);
  return l > 0 ? vec3(v.x / l, v.y / l, v.z / l) : vec3();
};
export const dot = (a: Vec3, b: Vec3) => a.x * b.x + a.y * b.y + a.z * b.z;

// --- Mat4 (column-major, WebGL convention) ---
export type Mat4 = Float32Array; // 16 elements

export function mat4Identity(): Mat4 {
  const m = new Float32Array(16);
  m[0] = m[5] = m[10] = m[15] = 1;
  return m;
}

export function mat4Multiply(a: Mat4, b: Mat4): Mat4 {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[r] * b[c * 4] +
        a[4 + r] * b[c * 4 + 1] +
        a[8 + r] * b[c * 4 + 2] +
        a[12 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

export function mat4Perspective(fovY: number, aspect: number, near: number, far: number): Mat4 {
  const f = 1 / Math.tan(fovY / 2);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) / (near - far);
  m[11] = -1;
  m[14] = (2 * far * near) / (near - far);
  return m;
}

export function mat4LookAt(eye: Vec3, target: Vec3, up: Vec3): Mat4 {
  const z = normalize(sub(eye, target)); // camera backward
  const x = normalize(cross(up, z));
  const y = cross(z, x);
  const m = mat4Identity();
  m[0] = x.x; m[4] = x.y; m[8] = x.z; m[12] = -dot(x, eye);
  m[1] = y.x; m[5] = y.y; m[9] = y.z; m[13] = -dot(y, eye);
  m[2] = z.x; m[6] = z.y; m[10] = z.z; m[14] = -dot(z, eye);
  return m;
}

// Transform a vec3 by mat4 (w=1).
export function transformPoint(m: Mat4, v: Vec3): Vec3 {
  const x = m[0] * v.x + m[4] * v.y + m[8] * v.z + m[12];
  const y = m[1] * v.x + m[5] * v.y + m[9] * v.z + m[13];
  const z = m[2] * v.x + m[6] * v.y + m[10] * v.z + m[14];
  const w = m[3] * v.x + m[7] * v.y + m[11] * v.z + m[15];
  return w !== 0 ? vec3(x / w, y / w, z / w) : vec3(x, y, z);
}

// --- GLSL ES 3.0 shaders (what WebGL2 uses) ---

export const RAW_WEBGL2_VERTEX = `#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUV;

uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProjection;

out vec3 vNormal;
out vec2 vUV;
out vec3 vWorldPos;

void main() {
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  gl_Position = uProjection * uView * worldPos;
  vNormal = mat3(uModel) * aNormal;
  vUV = aUV;
  vWorldPos = worldPos.xyz;
}`;

export const RAW_WEBGL2_FRAGMENT = `#version 300 es
precision mediump float;

in vec3 vNormal;
in vec2 vUV;
in vec3 vWorldPos;

uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uAmbient;
uniform vec3 uBaseColor;

out vec4 fragColor;

void main() {
  vec3 N = normalize(vNormal);
  vec3 L = normalize(uLightDir);
  float diff = max(dot(N, L), 0.0);
  vec3 color = uBaseColor * (uAmbient + uLightColor * diff);
  fragColor = vec4(color, 1.0);
}`;

// --- WebGL2 state machine model ---

export interface GLState {
  program: WebGLProgram | null;
  vao: WebGLVertexArrayObject | null;
  boundBuffers: Map<number, WebGLBuffer>;
  enabledFeatures: Set<string>;
}

// What libraries like Three.js abstract:
export const WEBGL2_ABSTRACTIONS = [
  { raw: 'getContext("webgl2")', library: 'new THREE.WebGPURenderer()' },
  { raw: 'compileShader + linkProgram', library: 'Material system' },
  { raw: 'bindBuffer + bufferData', library: 'Geometry/BufferAttribute' },
  { raw: 'vertexAttribPointer', library: 'Automatic attribute binding' },
  { raw: 'uniformMatrix4fv', library: 'Matrix auto-update' },
  { raw: 'drawArrays/drawElements', library: 'render() loop' },
  { raw: 'getExtension + enable', library: 'Automatic feature detection' },
  { raw: 'viewport + scissor', library: 'Automatic resize handling' },
  { raw: 'blendFunc + depthFunc', library: 'Material properties' },
  { raw: 'createTexture + texImage2D', library: 'TextureLoader' },
];

// --- Minimal triangle renderer (conceptual) ---

export function createTriangleGeometry(): { positions: Float32Array; normals: Float32Array; uvs: Float32Array; indices: Uint16Array } {
  return {
    positions: new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0, 0.5, 0]),
    normals: new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1]),
    uvs: new Float32Array([0, 0, 1, 0, 0.5, 1]),
    indices: new Uint16Array([0, 1, 2]),
  };
}

// Full raw WebGL2 init sequence (for reference/docs).
export const RAW_WEBGL2_SETUP = `
const canvas = document.getElementById('gl');
const gl = canvas.getContext('webgl2');

// 1. Shaders
const vs = gl.createShader(gl.VERTEX_SHADER);
gl.shaderSource(vs, vertexShaderSource);
gl.compileShader(vs);

const fs = gl.createShader(gl.FRAGMENT_SHADER);
gl.shaderSource(fs, fragmentShaderSource);
gl.compileShader(fs);

// 2. Program
const program = gl.createProgram();
gl.attachShader(program, vs);
gl.attachShader(program, fs);
gl.linkProgram(program);
gl.useProgram(program);

// 3. Geometry
const vao = gl.createVertexArray();
gl.bindVertexArray(vao);

const posBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

// 4. Render loop
function render() {
  gl.clearColor(0.1, 0.1, 0.1, 1);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  requestAnimationFrame(render);
}
render();
`;
