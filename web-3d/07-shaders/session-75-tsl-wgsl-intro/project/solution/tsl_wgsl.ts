/** TSL (Three.js Shading Language) and WGSL introduction. */

/** TSL node types. */
export const TSL_NODES = {
  // Constants
  float: "TSL.float(value)",
  vec2: "TSL.vec2(x, y)",
  vec3: "TSL.vec3(x, y, z)",
  vec4: "TSL.vec4(x, y, z, w)",

  // Math
  add: "TSL.add(a, b)",
  sub: "TSL.sub(a, b)",
  mul: "TSL.mul(a, b)",
  div: "TSL.div(a, b)",
  sin: "TSL.sin(x)",
  cos: "TSL.cos(x)",
  pow: "TSL.pow(base, exp)",
  sqrt: "TSL.sqrt(x)",
  abs: "TSL.abs(x)",
  floor: "TSL.floor(x)",
  ceil: "TSL.ceil(x)",
  fract: "TSL.fract(x)",
  mod: "TSL.mod(a, b)",
  min: "TSL.min(a, b)",
  max: "TSL.max(a, b)",
  clamp: "TSL.clamp(x, min, max)",
  mix: "TSL.mix(a, b, t)",
  step: "TSL.step(edge, x)",
  smoothstep: "TSL.smoothstep(edge0, edge1, x)",

  // Vector ops
  dot: "TSL.dot(a, b)",
  cross: "TSL.cross(a, b)",
  normalize: "TSL.normalize(v)",
  length: "TSL.length(v)",
  distance: "TSL.distance(a, b)",

  // Textures
  texture: "TSL.texture(texture)",
  textureLoad: "TSL.textureLoad(texture, coord)",

  // Time
  time: "TSL.time",
};

/** TSL material example. */
export const TSL_MATERIAL_EXAMPLE = `
import { color, float, vec3, uv, time, sin, mul, add, mix } from 'three/tsl';

const material = new THREE.MeshStandardNodeMaterial();
material.colorNode = mix(
  color(0xff0000),
  color(0x0000ff),
  sin(time.mul(2.0).add(uv().x.mul(10.0)))
);
`;

/** WGSL basics. */
export const WGSL_BASICS = {
  // WGSL is for WebGPU — future of web graphics
  // Similar to GLSL but more modern

  types: ["f32", "f16", "i32", "u32", "bool", "vec2<f32>", "vec3<f32>", "vec4<f32>", "mat4x4<f32>"],

  // WGSL compute shader example
  computeExample: `
@group(0) @binding(0) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(1) var<uniform> params: Params;

struct Particle {
  position: vec3<f32>,
  velocity: vec3<f32>,
  life: f32,
}

struct Params {
  deltaTime: f32,
  gravity: f32,
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let index = id.x;
  if (index >= arrayLength(&particles)) { return; }
  
  var p = particles[index];
  p.velocity.y -= params.gravity * params.deltaTime;
  p.position += p.velocity * params.deltaTime;
  p.life -= params.deltaTime;
  
  particles[index] = p;
}
`,
};

/** Comparison: GLSL vs TSL vs WGSL. */
export const SHADER_COMPARISON = {
  GLSL: {
    name: "GLSL (OpenGL Shading Language)",
    syntax: "C-like, imperative",
    platform: "WebGL",
    status: "Mature, widely supported",
    example: "gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);",
  },
  TSL: {
    name: "Three.js Shading Language",
    syntax: "Node-based, functional",
    platform: "Three.js (WebGL/WebGPU)",
    status: "New, experimental",
    example: "colorNode = mix(color(0xff0000), color(0x0000ff), uv().x)",
  },
  WGSL: {
    name: "WebGPU Shading Language",
    syntax: "Rust-like, modern",
    platform: "WebGPU",
    status: "New, growing support",
    example: "@fragment fn fs_main() -> @location(0) vec4<f32> { return vec4<f32>(1.0, 0.0, 0.0, 1.0); }",
  },
};

/** Migration guide: GLSL → TSL. */
export const GLSL_TO_TSL = {
  // Basic conversions
  "gl_FragColor = vec4(1.0)": "material.colorNode = color(0xffffff)",
  "uniform float time": "time (built-in node)",
  "texture2D(map, uv)": "texture(map).sample(uv())",
  "sin(x)": "sin(x)",
  "mix(a, b, t)": "mix(a, b, t)",
  "varying vec2 vUv": "uv() node",
};

/** When to use each. */
export const WHEN_TO_USE = {
  GLSL: "Production WebGL, broad compatibility, existing code",
  TSL: "Three.js projects, node-based workflows, WebGPU preparation",
  WGSL: "WebGPU compute shaders, advanced GPU work, future-proofing",
};
