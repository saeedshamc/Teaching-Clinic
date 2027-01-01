/** Noise functions for shaders — GLSL implementations and JS reference. */

/** GLSL hash function (common). */
export const GLSL_HASH = `
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
`;

/** GLSL value noise. */
export const GLSL_VALUE_NOISE = `
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f); // smoothstep interpolation

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`;

/** GLSL fbm (fractal Brownian motion). */
export const GLSL_FBM = `
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * valueNoise(p * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }

  return value;
}
`;

/** GLSL simplex noise (2D). */
export const GLSL_SIMPLEX_2D = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;

/** JS reference implementation of value noise (for testing). */
export function valueNoiseJS(x: number, y: number): number {
  const hash = (ix: number, iy: number) => {
    const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  };

  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  // Smoothstep
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);

  return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
}

/** JS reference implementation of fbm. */
export function fbmJS(x: number, y: number, octaves: number = 5): number {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1.0;

  for (let i = 0; i < octaves; i++) {
    value += amplitude * valueNoiseJS(x * frequency, y * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }

  return value;
}

/** Noise types comparison. */
export const NOISE_TYPES = {
  value: {
    description: "Interpolated random values at grid points",
    cost: "Low",
    quality: "Good for organic textures",
    glsl: "valueNoise",
  },
  simplex: {
    description: "Gradient noise with better distribution",
    cost: "Medium",
    quality: "Best for natural phenomena",
    glsl: "snoise",
  },
  perlin: {
    description: "Classic gradient noise",
    cost: "Medium",
    quality: "Good but has directional artifacts",
    glsl: "noise",
  },
  cellular: {
    description: "Voronoi cell patterns",
    cost: "High",
    quality: "Good for cracks, cells",
    glsl: "voronoi",
  },
  fbm: {
    description: "Fractal Brownian motion (multiple octaves)",
    cost: "High (scales with octaves)",
    quality: "Best for terrain, clouds",
    glsl: "fbm",
  },
};

/** Generate complete noise shader chunk. */
export function generateNoiseChunk(type: "value" | "simplex" | "fbm" = "fbm"): string {
  switch (type) {
    case "value": return GLSL_HASH + GLSL_VALUE_NOISE;
    case "simplex": return GLSL_SIMPLEX_2D;
    case "fbm": return GLSL_HASH + GLSL_VALUE_NOISE + GLSL_FBM;
    default: return GLSL_HASH + GLSL_VALUE_NOISE + GLSL_FBM;
  }
}
