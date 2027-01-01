// Camera path animation — spline-based camera movement.

export type Vec3 = [number, number, number];

export interface CameraKeyframe {
  position: Vec3;
  lookAt: Vec3;
  fov?: number;
  time: number; // 0..1 normalized
}

// Catmull-Rom spline interpolation for smooth camera paths.
export function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

// Interpolate camera along keyframes using Catmull-Rom.
export function interpolateCamera(
  keyframes: CameraKeyframe[],
  t: number
): { position: Vec3; lookAt: Vec3; fov: number } {
  if (keyframes.length === 0) return { position: [0, 0, 0], lookAt: [0, 0, 0], fov: 50 };
  if (keyframes.length === 1) {
    const kf = keyframes[0];
    return { position: kf.position, lookAt: kf.lookAt, fov: kf.fov ?? 50 };
  }

  // Clamp t
  t = Math.max(0, Math.min(1, t));

  // Find surrounding keyframes
  let i = 0;
  while (i < keyframes.length - 1 && keyframes[i + 1].time < t) i++;

  const kf0 = keyframes[Math.max(0, i - 1)];
  const kf1 = keyframes[i];
  const kf2 = keyframes[Math.min(i + 1, keyframes.length - 1)];
  const kf3 = keyframes[Math.min(i + 2, keyframes.length - 1)];

  // Local t within segment
  const segStart = kf1.time;
  const segEnd = kf2.time;
  const localT = segEnd > segStart ? (t - segStart) / (segEnd - segStart) : 0;

  // Interpolate each component
  const position: Vec3 = [0, 0, 0];
  const lookAt: Vec3 = [0, 0, 0];
  for (let axis = 0; axis < 3; axis++) {
    position[axis] = catmullRom(
      kf0.position[axis], kf1.position[axis], kf2.position[axis], kf3.position[axis], localT
    );
    lookAt[axis] = catmullRom(
      kf0.lookAt[axis], kf1.lookAt[axis], kf2.lookAt[axis], kf3.lookAt[axis], localT
    );
  }

  const fov = kf1.fov !== undefined && kf2.fov !== undefined
    ? kf1.fov + (kf2.fov - kf1.fov) * localT
    : (kf1.fov ?? kf2.fov ?? 50);

  return { position, lookAt, fov };
}

// Look-at matrix: compute rotation to look at target.
export function lookAtMatrix(
  eye: Vec3,
  target: Vec3,
  up: Vec3 = [0, 1, 0]
): { forward: Vec3; right: Vec3; up2: Vec3 } {
  const f = normalize(subtract(target, eye));
  const s = normalize(cross(f, up));
  const u = cross(s, f);
  return { forward: f, right: s, up2: u };
}

function subtract(a: Vec3, b: Vec3): Vec3 { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]);
  return len > 0 ? [v[0] / len, v[1] / len, v[2] / len] : [0, 0, 0];
}

// Camera shake: add noise to camera position.
export function cameraShake(
  basePosition: Vec3,
  time: number,
  intensity: number,
  frequency: number
): Vec3 {
  return [
    basePosition[0] + Math.sin(time * frequency * 1.0) * intensity,
    basePosition[1] + Math.sin(time * frequency * 1.3 + 1.0) * intensity,
    basePosition[2] + Math.sin(time * frequency * 1.7 + 2.0) * intensity,
  ];
}

// Orbit camera: circular path around target.
export function orbitCamera(
  target: Vec3,
  radius: number,
  angle: number,
  height: number
): { position: Vec3; lookAt: Vec3 } {
  const x = target[0] + Math.cos(angle) * radius;
  const z = target[2] + Math.sin(angle) * radius;
  return {
    position: [x, target[1] + height, z],
    lookAt: target,
  };
}

// Dolly zoom (Hitchcock effect): move camera while changing FOV to keep subject size constant.
export function dollyZoom(
  distance: number,
  fov: number,
  subjectDistance: number
): { distance: number; fov: number } {
  // Keep subject size constant: distance * tan(fov/2) = constant
  const constant = subjectDistance * Math.tan((fov * Math.PI / 180) / 2);
  const newFov = 2 * Math.atan(constant / distance) * (180 / Math.PI);
  return { distance, fov: newFov };
}

// Ease camera movement.
export function easeCameraT(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
