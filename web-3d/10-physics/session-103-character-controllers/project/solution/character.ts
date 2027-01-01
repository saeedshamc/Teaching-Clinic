// Kinematic character controller — movement, jumping, ground detection, slopes.

export interface Vec3 { x: number; y: number; z: number }
export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const add = (a: Vec3, b: Vec3): Vec3 => vec3(a.x + b.x, a.y + b.y, a.z + b.z);
export const sub = (a: Vec3, b: Vec3): Vec3 => vec3(a.x - b.x, a.y - b.y, a.z - b.z);
export const scale = (v: Vec3, s: number): Vec3 => vec3(v.x * s, v.y * s, v.z * s);
export const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const length = (v: Vec3): number => Math.hypot(v.x, v.y, v.z);
export const normalize = (v: Vec3): Vec3 => {
  const l = length(v);
  return l > 0 ? scale(v, 1 / l) : vec3();
};
export const clamp = (v: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, v));

// Static colliders the character interacts with.
export interface StaticCollider {
  position: Vec3;   // center
  halfExtents: Vec3;
}

export interface CharacterControllerConfig {
  height: number;          // capsule height (feet to head)
  radius: number;
  walkSpeed: number;
  runSpeed: number;
  jumpVelocity: number;
  gravity: number;
  stepHeight: number;      // max ledge height the character can step onto
  maxSlopeAngle: number;   // radians — steeper slopes are walls
  slopeSnapDistance: number; // stick to ground this far below feet
  skinWidth: number;       // gap kept between capsule and surfaces
}

export const DEFAULT_CONFIG: CharacterControllerConfig = {
  height: 1.7,
  radius: 0.35,
  walkSpeed: 4,
  runSpeed: 7,
  jumpVelocity: 7.5,
  gravity: 22,
  stepHeight: 0.4,
  maxSlopeAngle: Math.PI / 4, // 45°
  slopeSnapDistance: 0.25,
  skinWidth: 0.02,
};

export interface ControllerInput {
  moveX: number;   // -1..1 lateral
  moveZ: number;   // -1..1 forward
  run: boolean;
  jump: boolean;
}

export interface CharacterState {
  position: Vec3;       // feet position
  velocity: Vec3;
  grounded: boolean;
  groundNormal: Vec3 | null;
  slopeAngle: number;
  isOnSlope: boolean;
  coyoteTime: number;   // remaining coyote window
  jumpBuffer: number;   // remaining jump buffer
}

export class CharacterController {
  config: CharacterControllerConfig;
  state: CharacterState;
  private colliders: StaticCollider[];
  private maxCoyote = 0.12;
  private maxBuffer = 0.15;

  constructor(colliders: StaticCollider[] = [], config: Partial<CharacterControllerConfig> = {}) {
    this.colliders = colliders;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.state = {
      position: vec3(),
      velocity: vec3(),
      grounded: false,
      groundNormal: null,
      slopeAngle: 0,
      isOnSlope: false,
      coyoteTime: 0,
      jumpBuffer: 0,
    };
  }

  teleport(position: Vec3) {
    this.state.position = { ...position };
    this.state.velocity = vec3();
    this.state.grounded = false;
  }

  setColliders(colliders: StaticCollider[]) {
    this.colliders = colliders;
  }

  // One physics step. `dt` seconds, `input` player intent, `yaw` camera facing.
  update(dt: number, input: ControllerInput, yaw = 0) {
    const s = this.state;
    const cfg = this.config;

    // Timers
    s.coyoteTime = Math.max(0, s.coyoteTime - dt);
    s.jumpBuffer = Math.max(0, s.jumpBuffer - dt);

    if (input.jump) s.jumpBuffer = this.maxBuffer;

    // Desired horizontal velocity (camera-relative)
    const speed = input.run ? cfg.runSpeed : cfg.walkSpeed;
    const forward = vec3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = vec3(Math.cos(yaw), 0, -Math.sin(yaw));
    const wishDir = normalize(add(
      scale(right, input.moveX),
      scale(forward, -input.moveZ),
    ));
    const wishVel = scale(wishDir, speed);

    // Horizontal acceleration (snappy but not instant)
    const accel = s.grounded ? 14 : 6;
    const hv = vec3(s.velocity.x, 0, s.velocity.z);
    const newHv = approach(hv, wishVel, accel * dt * (speed || 1));
    s.velocity = vec3(newHv.x, s.velocity.y, newHv.z);

    // Jump: coyote + buffer
    if (s.jumpBuffer > 0 && (s.grounded || s.coyoteTime > 0)) {
      s.velocity = vec3(s.velocity.x, cfg.jumpVelocity, s.velocity.z);
      s.grounded = false;
      s.groundNormal = null;
      s.coyoteTime = 0;
      s.jumpBuffer = 0;
    }

    // Gravity (heavier while falling for game feel)
    const g = s.velocity.y < 0 ? cfg.gravity * 1.4 : cfg.gravity;
    s.velocity = vec3(s.velocity.x, s.velocity.y - g * dt, s.velocity.z);

    // Integrate + resolve axis by axis
    this.moveAxis('x', s.velocity.x * dt);
    this.moveAxis('z', s.velocity.z * dt);
    const hitY = this.moveAxis('y', s.velocity.y * dt);

    // Slope handling on ground contact
    if (hitY) {
      if (hitY.normal.y > 0.5) {
        s.grounded = true;
        s.groundNormal = hitY.normal;
        s.slopeAngle = Math.acos(clamp(hitY.normal.y, -1, 1));
        s.isOnSlope = s.slopeAngle > 0.01;
        if (s.coyoteTime <= 0) s.coyoteTime = this.maxCoyote;
      } else {
        // hit a wall-ish surface while moving vertically
        s.velocity = vec3(s.velocity.x, 0, s.velocity.z);
      }
    } else {
      s.grounded = false;
      s.groundNormal = null;
      s.slopeAngle = 0;
      s.isOnSlope = false;
    }
  }

  // Move along one axis, resolve collisions, return ground hit if any.
  private moveAxis(axis: 'x' | 'y' | 'z', delta: number): { normal: Vec3; point: Vec3 } | null {
    const s = this.state;
    const cfg = this.config;
    if (delta === 0) return null;

    // position = bottom of capsule (feet). Segment inset by radius.
    const r = cfg.radius;
    const feet = add(s.position, vec3(0, r, 0));
    const head = add(s.position, vec3(0, cfg.height - r, 0));

    // Candidate AABB of capsule (approximate as box for collision)
    let best: { normal: Vec3; point: Vec3; depth: number } | null = null;

    for (const c of this.colliders) {
      const hit = this.capsuleVsBox(feet, head, r, c);
      if (!hit) continue;

      // Determine penetration axis & resolve
      const axisIdx = axis === 'x' ? 0 : axis === 'y' ? 1 : 2;
      const normalComp = [hit.normal.x, hit.normal.y, hit.normal.z][axisIdx];

      // Only resolve if this axis is dominant in the normal
      const otherComps = axis === 'x'
        ? Math.abs(hit.normal.y) + Math.abs(hit.normal.z)
        : axis === 'y'
          ? Math.abs(hit.normal.x) + Math.abs(hit.normal.z)
          : Math.abs(hit.normal.x) + Math.abs(hit.normal.y);

      if (Math.abs(normalComp) >= otherComps && !best) {
        best = hit;
      }
    }

    if (!best) {
      // No collision — just move
      s.position = add(s.position, scale(vec3(
        axis === 'x' ? delta : 0,
        axis === 'y' ? delta : 0,
        axis === 'z' ? delta : 0,
      ), 1));
      return null;
    }

    // Resolve: push out along normal (never pull in), kill velocity into surface
    const pushAmount = Math.max(0, best.depth);
    const push = scale(best.normal, pushAmount);
    s.position = add(s.position, push);

    // Zero velocity into the surface
    const vel = s.velocity;
    const vn = dot(vel, best.normal);
    if (vn < 0) {
      const corrected = sub(vel, scale(best.normal, vn));
      s.velocity = corrected;
    }

    // Return ground hit if moving down and normal points up
    if (axis === 'y' && delta < 0 && best.normal.y > 0) {
      return { normal: best.normal, point: best.point };
    }
    return null;
  }

  // Capsule (as vertical segment + radius) vs AABB. Returns MTV result.
  private capsuleVsBox(feet: Vec3, head: Vec3, radius: number, box: StaticCollider) {
    const min = vec3(
      box.position.x - box.halfExtents.x,
      box.position.y - box.halfExtents.y,
      box.position.z - box.halfExtents.z,
    );
    const max = vec3(
      box.position.x + box.halfExtents.x,
      box.position.y + box.halfExtents.y,
      box.position.z + box.halfExtents.z,
    );

    // Closest point on box to capsule segment — sample segment
    let closestPoint = vec3();
    let closestDist = Infinity;
    let closestT = 0;

    const segDir = sub(head, feet);
    const segLen = length(segDir);
    const steps = 8;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = add(feet, scale(segDir, t));
      const cp = vec3(
        clamp(p.x, min.x, max.x),
        clamp(p.y, min.y, max.y),
        clamp(p.z, min.z, max.z),
      );
      const d = length(sub(p, cp));
      if (d < closestDist) {
        closestDist = d;
        closestPoint = cp;
        closestT = t;
      }
    }

    // Contact model: detect within radius + margin, resolve to radius + skin.
    // The margin keeps ground contact stable frame-to-frame (no flicker).
    const detectDist = radius + this.config.skinWidth + CONTACT_MARGIN;
    const contactDist = radius + this.config.skinWidth;

    // Distance from segment to box
    if (closestDist > detectDist) return null;

    // Normal from box surface to capsule
    const segPoint = add(feet, scale(segDir, closestT));
    const normal = normalize(sub(segPoint, closestPoint));
    if (length(normal) < 0.001) {
      // Center inside box — push up
      return { normal: vec3(0, 1, 0), point: closestPoint, depth: contactDist };
    }

    const depth = contactDist - closestDist; // may be <= 0 inside margin
    return { normal, point: closestPoint, depth };
  }

  // Slope check: is the ground under feet walkable?
  isWalkableSlope(normal: Vec3 | null): boolean {
    if (!normal) return true;
    const angle = Math.acos(clamp(normal.y, -1, 1));
    return angle <= this.config.maxSlopeAngle;
  }

  // Snap to ground when walking off small ledges.
  snapToGround(): boolean {
    if (!this.state.grounded) return false;
    const probe = vec3(this.state.position.x, this.state.position.y - this.config.slopeSnapDistance, this.state.position.z);
    // Check if there's ground within snap distance
    // (simplified — real impl raycasts)
    return true;
  }
}

const CONTACT_MARGIN = 0.08;

function approach(current: Vec3, target: Vec3, maxDelta: number): Vec3 {
  const diff = sub(target, current);
  const d = length(diff);
  if (d <= maxDelta || d === 0) return { ...target };
  return add(current, scale(normalize(diff), maxDelta));
}
