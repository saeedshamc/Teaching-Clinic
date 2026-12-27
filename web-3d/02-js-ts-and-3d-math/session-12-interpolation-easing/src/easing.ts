/**
 * Interpolation and easing functions for smooth animation.
 */

/** Linear interpolation. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Inverse lerp: find t such that lerp(a,b,t) = v. */
export function inverseLerp(a: number, b: number, v: number): number {
  if (Math.abs(b - a) < 1e-12) return 0;
  return (v - a) / (b - a);
}

/** Remap value from one range to another. */
export function remap(v: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  const t = inverseLerp(inMin, inMax, v);
  return lerp(outMin, outMax, t);
}

/** Smoothstep: smooth 0→1 transition with zero velocity at ends. */
export function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/** Clamp t to [0,1]. */
export function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

// ─── Easing functions (input t ∈ [0,1], output progress) ───

export const easing = {
  linear: (t: number) => t,

  easeInQuad: (t: number) => t * t,
  easeOutQuad: (t: number) => t * (2 - t),
  easeInOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),

  easeInCubic: (t: number) => t * t * t,
  easeOutCubic: (t: number) => (--t) * t * t + 1,
  easeInOutCubic: (t: number) =>
    t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,

  easeInQuart: (t: number) => t * t * t * t,
  easeOutQuart: (t: number) => 1 - (--t) * t * t * t,
  easeInOutQuart: (t: number) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t,

  easeInSine: (t: number) => 1 - Math.cos((t * Math.PI) / 2),
  easeOutSine: (t: number) => Math.sin((t * Math.PI) / 2),
  easeInOutSine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,

  easeInExpo: (t: number) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)),
  easeOutExpo: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  easeInOutExpo: (t: number) =>
    t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,

  easeInBack: (t: number) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return c3 * t * t * t - c1 * t * t;
  },
  easeOutBack: (t: number) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
  easeInOutBack: (t: number) => {
    const c1 = 1.70158, c2 = c1 * 1.525;
    return t < 0.5
      ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
      : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2;
  },

  easeInElastic: (t: number) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4);
  },
  easeOutElastic: (t: number) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
  easeInOutElastic: (t: number) => {
    const c5 = (2 * Math.PI) / 4.5;
    return t === 0 ? 0 : t === 1 ? 1 : t < 0.5
      ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c5)) / 2
      : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c5)) / 2 + 1;
  },

  easeInBounce: (t: number) => 1 - easing.easeOutBounce(1 - t),
  easeOutBounce: (t: number) => {
    const n1 = 7.5625, d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  },
  easeInOutBounce: (t: number) =>
    t < 0.5 ? (1 - easing.easeOutBounce(1 - 2 * t)) / 2 : (1 + easing.easeOutBounce(2 * t - 1)) / 2,
} as const;

export type EasingName = keyof typeof easing;

/** Apply easing to interpolate between two values. */
export function ease(animate: (t: number) => number, from: number, to: number, duration: number): (elapsed: number) => number {
  return (elapsed: number) => {
    const t = clamp01(elapsed / duration);
    return lerp(from, to, animate(t));
  };
}

/** Spring physics for natural motion. */
export class Spring {
  private velocity = 0;
  private position: number;

  constructor(
    private target: number,
    initial = 0,
    private stiffness = 170,
    private damping = 26,
    private mass = 1
  ) {
    this.position = initial;
  }

  /** Advance spring by dt seconds. Returns current position. */
  update(dt: number): number {
    const force = -this.stiffness * (this.position - this.target);
    const dampingForce = -this.damping * this.velocity;
    const acceleration = (force + dampingForce) / this.mass;
    this.velocity += acceleration * dt;
    this.position += this.velocity * dt;
    return this.position;
  }

  setTarget(t: number): void { this.target = t; }
  snap(): void { this.position = this.target; this.velocity = 0; }
  get value(): number { return this.position; }
  get isSettled(): boolean {
    return Math.abs(this.position - this.target) < 0.001 && Math.abs(this.velocity) < 0.001;
  }
}

/** Frame-based animation helper. */
export class Animator {
  private startTime = 0;
  private rafId = 0;
  private running = false;

  constructor(private readonly onFrame: (t: number) => void) {}

  start(): void {
    this.running = true;
    this.startTime = performance.now();
    const step = (now: number) => {
      if (!this.running) return;
      const t = (now - this.startTime) / 1000;
      this.onFrame(t);
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }
}
