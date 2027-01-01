// Spring physics for animations — damped harmonic oscillator.

export interface SpringConfig {
  stiffness: number;   // k — how strong the spring pulls
  damping: number;     // c — how much energy is lost
  mass: number;        // m — inertia
}

export interface SpringState {
  value: number;
  velocity: number;
  target: number;
}

// Default spring configs for different feels.
export const SPRING_PRESETS: Record<string, SpringConfig> = {
  snappy: { stiffness: 400, damping: 30, mass: 1 },
  smooth: { stiffness: 100, damping: 20, mass: 1 },
  bouncy: { stiffness: 200, damping: 10, mass: 1 },
  stiff: { stiffness: 1000, damping: 50, mass: 1 },
  gentle: { stiffness: 50, damping: 15, mass: 1 },
};

// Create a spring state.
export function createSpring(initial = 0, target = 0): SpringState {
  return { value: initial, velocity: 0, target };
}

// Set spring target.
export function setSpringTarget(spring: SpringState, target: number): void {
  spring.target = target;
}

// Update spring physics (semi-implicit Euler integration).
export function updateSpring(spring: SpringState, config: SpringConfig, dt: number): void {
  const displacement = spring.value - spring.target;
  const springForce = -config.stiffness * displacement;
  const dampingForce = -config.damping * spring.velocity;
  const acceleration = (springForce + dampingForce) / config.mass;

  spring.velocity += acceleration * dt;
  spring.value += spring.velocity * dt;
}

// Check if spring has settled (within epsilon).
export function isSpringSettled(spring: SpringState, epsilon = 0.001): boolean {
  return Math.abs(spring.value - spring.target) < epsilon && Math.abs(spring.velocity) < epsilon;
}

// Get spring progress 0..1 (how close to target).
export function springProgress(spring: SpringState): number {
  const dist = Math.abs(spring.target - spring.value);
  return Math.max(0, Math.min(1, 1 - dist));
}

// Spring for scalar values (position, scale, etc).
export class ScalarSpring {
  private state: SpringState;
  private config: SpringConfig;

  constructor(config: SpringConfig, initial = 0) {
    this.config = config;
    this.state = createSpring(initial, initial);
  }

  set(target: number) { this.state.target = target; }
  get value() { return this.state.value; }
  get velocity() { return this.state.velocity; }

  update(dt: number): number {
    updateSpring(this.state, this.config, dt);
    return this.state.value;
  }

  snap() {
    this.state.value = this.state.target;
    this.state.velocity = 0;
  }

  get settled() { return isSpringSettled(this.state); }
}

// Spring for 2D/3D vectors.
export class VectorSpring {
  private springs: ScalarSpring[];

  constructor(config: SpringConfig, dimensions = 3, initial: number[] = []) {
    this.springs = Array.from({ length: dimensions }, (_, i) =>
      new ScalarSpring(config, initial[i] ?? 0)
    );
  }

  set(target: number[]) {
    for (let i = 0; i < this.springs.length; i++) {
      this.springs[i].set(target[i] ?? 0);
    }
  }

  update(dt: number): number[] {
    return this.springs.map((s) => s.update(dt));
  }

  get value() { return this.springs.map((s) => s.value); }
  get settled() { return this.springs.every((s) => s.settled); }
}

// Spring for rotation (quaternion-like, simplified to single axis).
export class RotationSpring {
  private spring: ScalarSpring;

  constructor(config: SpringConfig) {
    this.spring = new ScalarSpring(config, 0);
  }

  set(target: number) { this.spring.set(target); }
  update(dt: number): number { return this.spring.update(dt); }
  get value() { return this.spring.value; }
  snap() { this.spring.snap(); }
}

// Physics-based drag: object follows pointer with spring.
export class DragSpring {
  private spring: VectorSpring;
  private config: SpringConfig;

  constructor(config: SpringConfig = SPRING_PRESETS.smooth) {
    this.config = config;
    this.spring = new VectorSpring(config, 3);
  }

  setTarget(x: number, y: number, z: number) {
    this.spring.set([x, y, z]);
  }

  update(dt: number): [number, number, number] {
    return this.spring.update(dt) as [number, number, number];
  }

  get position() { return this.spring.value as [number, number, number]; }
  get velocity() { return this.spring.springs.map((s) => s.velocity); }
}

// Momentum: apply impulse to spring.
export function applyImpulse(spring: SpringState, impulse: number): void {
  spring.velocity += impulse;
}

// Damped oscillation frequency.
export function springFrequency(config: SpringConfig): number {
  return (1 / (2 * Math.PI)) * Math.sqrt(config.stiffness / config.mass);
}

// Damping ratio: <1 underdamped, =1 critical, >1 overdamped.
export function dampingRatio(config: SpringConfig): number {
  return config.damping / (2 * Math.sqrt(config.stiffness * config.mass));
}
