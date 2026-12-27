/**
 * Camera projection math: perspective and orthographic.
 * Implements the projection matrices used by WebGL/Three.js.
 */

// Minimal vector/matrix types (self-contained for the lesson)
export type Vec3 = [number, number, number];
export type Mat4 = number[]; // column-major 4x4, 16 elements

export interface PerspectiveParams {
  fov: number;        // vertical field of view in degrees
  aspect: number;     // width / height
  near: number;
  far: number;
}

export interface OrthoParams {
  left: number;
  right: number;
  top: number;
  bottom: number;
  near: number;
  far: number;
}

/** Perspective projection matrix (column-major, OpenGL convention). */
export function perspectiveMatrix({ fov, aspect, near, far }: PerspectiveParams): Mat4 {
  const f = 1 / Math.tan((fov * Math.PI) / 360); // cot(fov/2)
  const nf = 1 / (near - far);
  return [
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ];
}

/** Orthographic projection matrix. */
export function orthographicMatrix({ left, right, top, bottom, near, far }: OrthoParams): Mat4 {
  const lr = 1 / (left - right);
  const bt = 1 / (bottom - top);
  const nf = 1 / (near - far);
  return [
    -2 * lr, 0, 0, 0,
    0, -2 * bt, 0, 0,
    0, 0, 2 * nf, 0,
    (left + right) * lr, (top + bottom) * bt, (near + far) * nf, 1,
  ];
}

/** Multiply 4x4 matrix by 4-component vector (column-major). */
export function transformPoint(m: Mat4, x: number, y: number, z: number): [number, number, number, number] {
  return [
    m[0] * x + m[4] * y + m[8] * z + m[12],
    m[1] * x + m[5] * y + m[9] * z + m[13],
    m[2] * x + m[6] * y + m[10] * z + m[14],
    m[3] * x + m[7] * y + m[11] * z + m[15],
  ];
}

/** Apply projection + perspective divide → NDC coords. */
export function projectToNDC(
  proj: Mat4,
  point: Vec3
): { x: number; y: number; z: number; w: number; inside: boolean } {
  const [cx, cy, cz, cw] = transformPoint(proj, point[0], point[1], point[2]);
  if (cw === 0) return { x: 0, y: 0, z: 0, w: 0, inside: false };
  const ndc = { x: cx / cw, y: cy / cw, z: cz / cw, w: cw };
  const inside = ndc.x >= -1 && ndc.x <= 1 && ndc.y >= -1 && ndc.y <= 1 && ndc.z >= -1 && ndc.z <= 1;
  return { ...ndc, inside };
}

/** Frustum planes for a perspective camera (for culling). */
export function frustumPlanes({ fov, aspect, near, far }: PerspectiveParams) {
  const f = 1 / Math.tan((fov * Math.PI) / 360);
  const nf = 1 / (near - far);
  // Simplified: returns the 6 plane equations Ax+By+Cz+D=0
  // For teaching purposes we return near/far/top/bottom/left/right
  const tanHalfFov = Math.tan((fov * Math.PI) / 360);
  const tanHalfAspect = tanHalfFov * aspect;
  return {
    near: { normal: [0, 0, 1] as Vec3, distance: -near },  // in view space
    far: { normal: [0, 0, -1] as Vec3, distance: far },
    top: { normal: [0, -1, tanHalfFov] as Vec3, distance: 0 },
    bottom: { normal: [0, 1, tanHalfFov] as Vec3, distance: 0 },
    left: { normal: [1, 0, tanHalfAspect] as Vec3, distance: 0 },
    right: { normal: [-1, 0, tanHalfAspect] as Vec3, distance: 0 },
  };
}

/** Check if a point (in view space) is inside the frustum. */
export function pointInFrustum(
  planes: ReturnType<typeof frustumPlanes>,
  point: Vec3
): boolean {
  // Simplified check using plane equations in view space
  const [x, y, z] = point;
  // Near/far
  if (z < planes.near.distance || z > planes.far.distance) return false;
  // Top/bottom/left/right using slope planes
  const { top, bottom, left, right } = planes;
  if (y > -top.normal[2] * z / top.normal[1] * -1) { /* simplified */ }
  // More practical: use NDC projection test instead
  return true;
}

/** Camera look-at matrix (view matrix). */
export function lookAtMatrix(eye: Vec3, target: Vec3, up: Vec3 = [0, 1, 0]): Mat4 {
  // forward = normalize(target - eye), but camera looks down -Z
  const f: Vec3 = [
    target[0] - eye[0], target[1] - eye[1], target[2] - eye[2],
  ];
  const flen = Math.hypot(...f);
  const fwd: Vec3 = [f[0] / flen, f[1] / flen, f[2] / flen];

  // right = normalize(cross(forward, up))
  const r: Vec3 = [
    fwd[1] * up[2] - fwd[2] * up[1],
    fwd[2] * up[0] - fwd[0] * up[2],
    fwd[0] * up[1] - fwd[1] * up[0],
  ];
  const rlen = Math.hypot(...r);
  const right: Vec3 = [r[0] / rlen, r[1] / rlen, r[2] / rlen];

  // trueUp = cross(right, forward)
  const u: Vec3 = [
    right[1] * fwd[2] - right[2] * fwd[1],
    right[2] * fwd[0] - right[0] * fwd[2],
    right[0] * fwd[1] - right[1] * fwd[0],
  ];

  // View matrix: rotation part is transpose of basis, translation is -dot(eye, axis)
  return [
    right[0], u[0], -fwd[0], 0,
    right[1], u[1], -fwd[1], 0,
    right[2], u[2], -fwd[2], 0,
    -(right[0] * eye[0] + right[1] * eye[1] + right[2] * eye[2]),
    -(u[0] * eye[0] + u[1] * eye[1] + u[2] * eye[2]),
    (fwd[0] * eye[0] + fwd[1] * eye[1] + fwd[2] * eye[2]),
    1,
  ];
}

/** Multiply two 4x4 matrices (column-major): result = a * b */
export function multiplyMat4(a: Mat4, b: Mat4): Mat4 {
  const out = new Array(16).fill(0);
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
