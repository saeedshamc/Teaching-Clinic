// Faked physics — cheap, believable motion for UI/effects without a physics engine.

export interface Vec2 { x: number; y: number }
export const v2 = (x = 0, y = 0): Vec2 => ({ x, y });
export const add2 = (a: Vec2, b: Vec2): Vec2 => v2(a.x + b.x, a.y + b.y);
export const sub2 = (a: Vec2, b: Vec2): Vec2 => v2(a.x - b.x, a.y - b.y);
export const scale2 = (v: Vec2, s: number): Vec2 => v2(v.x * s, v.y * s);
export const len2 = (v: Vec2): number => Math.hypot(v.x, v.y);
export const norm2 = (v: Vec2): Vec2 => {
  const l = len2(v);
  return l > 0 ? scale2(v, 1 / l) : v2();
};
export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// --- Spring-damper (1D or 2D) — the workhorse of fake physics ---

export interface SpringState {
  value: number;
  velocity: number;
  target: number;
  stiffness: number; // k — higher = snappier
  damping: number;   // c — higher = less bounce
}

export function createSpring(initial = 0, stiffness = 170, damping = 26): SpringState {
  return { value: initial, velocity: 0, target: initial, stiffness, damping };
}

// Semi-implicit Euler — stable for typical UI stiffness/damping.
export function stepSpring(s: SpringState, dt: number) {
  const force = -s.stiffness * (s.value - s.target) - s.damping * s.velocity;
  s.velocity += force * dt;
  s.value += s.velocity * dt;
}

export function springAtRest(s: SpringState, eps = 0.001): boolean {
  return Math.abs(s.value - s.target) < eps && Math.abs(s.velocity) < eps;
}

// --- Squash & stretch: fake impact response ---

export interface SquashState {
  scaleX: number;
  scaleY: number;
  velocity: number; // impact impulse
}

export function createSquash(): SquashState {
  return { scaleX: 1, scaleY: 1, velocity: 0 };
}

export function applySquash(s: SquashState, impact: number) {
  // impact > 0 squashes (flatten), < 0 stretches
  s.velocity += impact;
}

export function stepSquash(s: SquashState, dt: number) {
  // Spring back to 1 with overshoot
  const k = 200, c = 12;
  const disp = s.scaleY - 1;
  const acc = -k * disp - c * s.velocity;
  s.velocity += acc * dt;
  s.scaleY += s.velocity * dt;
  // volume-ish preservation: scaleX compensates
  s.scaleX = clamp(1 / Math.max(0.3, s.scaleY), 0.5, 2);
}

// --- Verlet rope/chain — cheap hanging cables, whips ---

export interface VerletPoint {
  pos: Vec2;
  prev: Vec2;
  pinned?: boolean;
}

export function createVerletPoint(x: number, y: number, pinned = false): VerletPoint {
  return { pos: v2(x, y), prev: v2(x, y), pinned };
}

export function stepVerletPoint(p: VerletPoint, gravity: Vec2, dt: number, damping = 0.99) {
  if (p.pinned) return;
  const vel = scale2(sub2(p.pos, p.prev), damping);
  p.prev = { ...p.pos };
  p.pos = add2(p.pos, add2(vel, scale2(gravity, dt * dt)));
}

// Distance constraint between two verlet points (iterative).
export function solveVerletDistance(a: VerletPoint, b: VerletPoint, restLength: number, stiffness = 1) {
  const delta = sub2(b.pos, a.pos);
  const dist = len2(delta);
  if (dist < 1e-6) return;
  const diff = ((dist - restLength) / dist) * stiffness * 0.5;
  const offset = scale2(delta, diff);
  // a moves toward b (+delta), b moves toward a (-delta)
  if (!a.pinned) a.pos = add2(a.pos, offset);
  if (!b.pinned) b.pos = sub2(b.pos, offset);
}

export function verletChain(points: VerletPoint[], segmentLength: number, iterations = 3) {
  for (let i = 0; i < iterations; i++) {
    for (let j = 0; j < points.length - 1; j++) {
      solveVerletDistance(points[j], points[j + 1], segmentLength);
    }
  }
}

// --- Fake gravity drop with bounce (for UI elements, confetti) ---

export interface FakeBody {
  pos: Vec2;
  vel: Vec2;
  bounce: number; // 0..1 restitution
  floorY: number;
}

export function stepFakeBody(b: FakeBody, dt: number, gravity = 980) {
  b.vel.y += gravity * dt;
  b.pos = add2(b.pos, scale2(b.vel, dt));
  if (b.pos.y > b.floorY) {
    b.pos.y = b.floorY;
    b.vel.y = -b.vel.y * b.bounce;
    b.vel.x *= 0.98; // ground friction
    if (Math.abs(b.vel.y) < 20) b.vel.y = 0;
  }
}

// --- Parallax / lag-follow — object trails behind target ---

export interface LagFollower {
  pos: Vec2;
  target: Vec2;
  lerpFactor: number; // 0..1 — lower = more lag
}

export function stepLagFollower(f: LagFollower, dt: number) {
  const t = 1 - Math.pow(1 - f.lerpFactor, dt * 60);
  f.pos = add2(f.pos, scale2(sub2(f.target, f.pos), t));
}

// --- Fake "physics" camera shake ---

export function shakeOffset(time: number, intensity: number, freq = 30): Vec2 {
  return v2(
    Math.sin(time * freq * 1.1) * intensity,
    Math.cos(time * freq * 0.9) * intensity * 0.7,
  );
}
