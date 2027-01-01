/** SDF (Signed Distance Functions) and gradients for shaders. */

/** SDF primitives in GLSL. */
export const SDF_PRIMITIVES = {
  sphere: `
float sdSphere(vec3 p, float r) {
  return length(p) - r;
}
`,
  box: `
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
`,
  torus: `
float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}
`,
  plane: `
float sdPlane(vec3 p, vec3 n, float h) {
  return dot(p, n) + h;
}
`,
  capsule: `
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
`,
};

/** SDF operations (CSG). */
export const SDF_OPERATIONS = {
  union: `
float opUnion(float d1, float d2) {
  return min(d1, d2);
}
`,
  subtraction: `
float opSubtraction(float d1, float d2) {
  return max(d1, -d2);
}
`,
  intersection: `
float opIntersection(float d1, float d2) {
  return max(d1, d2);
}
`,
  smoothUnion: `
float opSmoothUnion(float d1, float d2, float k) {
  float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return mix(d2, d1, h) - k * h * (1.0 - h);
}
`,
  smoothSubtraction: `
float opSmoothSubtraction(float d1, float d2, float k) {
  float h = clamp(0.5 - 0.5 * (d2 + d1) / k, 0.0, 1.0);
  return mix(d2, -d1, h) + k * h * (1.0 - h);
}
`,
};

/** SDF gradient (for normals). */
export const SDF_GRADIENT = `
vec3 sdfGradient(vec3 p, float epsilon) {
  vec2 e = vec2(epsilon, 0.0);
  return normalize(vec3(
    sdScene(p + e.xyy) - sdScene(p - e.xyy),
    sdScene(p + e.yxy) - sdScene(p - e.yxy),
    sdScene(p + e.yyx) - sdScene(p - e.yyx)
  ) / (2.0 * epsilon));
}
`;

/** JS reference for SDF sphere. */
export function sdSphereJS(x: number, y: number, z: number, r: number): number {
  return Math.sqrt(x * x + y * y + z * z) - r;
}

/** JS reference for SDF box. */
export function sdBoxJS(x: number, y: number, z: number, bx: number, by: number, bz: number): number {
  const qx = Math.abs(x) - bx;
  const qy = Math.abs(y) - by;
  const qz = Math.abs(z) - bz;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const oz = Math.max(qz, 0);
  const outside = Math.sqrt(ox * ox + oy * oy + oz * oz);
  const inside = Math.min(Math.max(qx, Math.max(qy, qz)), 0);
  return outside + inside;
}

/** Ray marching for SDF rendering. */
export const RAY_MARCHING = `
vec2 raymarch(vec3 ro, vec3 rd, float maxDist, float maxSteps) {
  float t = 0.0;
  for (int i = 0; i < 100; i++) {
    vec3 p = ro + rd * t;
    float d = sdScene(p);
    if (d < 0.001) return vec2(t, d);
    t += d;
    if (t > maxDist || i > int(maxSteps)) break;
  }
  return vec2(-1.0, -1.0);
}
`;

/** SDF usage patterns. */
export const SDF_PATTERNS = {
  sphere: { sdf: "sdSphere", use: "Planets, bubbles, simple shapes" },
  box: { sdf: "sdBox", use: "Buildings, crates, UI elements" },
  torus: { sdf: "sdTorus", use: "Rings, wheels, portals" },
  smoothUnion: { sdf: "opSmoothUnion", use: "Organic blending, creatures" },
  displacement: { sdf: "sdfGradient", use: "Surface detail, terrain" },
};
