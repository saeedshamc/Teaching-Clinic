// GSAP-style timeline system — sequencing, labels, callbacks.
// GSAP timelines let you choreograph multiple tweens with precise timing.

export type EaseFn = (t: number) => number;

export const Eases: Record<string, EaseFn> = {
  none: (t) => t,
  power1: (t) => t,
  power2: (t) => t * t,
  power3: (t) => t * t * t,
  power4: (t) => t * t * t * t,
  back: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  elastic: (t) => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1,
  bounce: (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  },
};

// A single tween: animate a value over time.
export interface Tween {
  id: string;
  target: Record<string, number>;
  from: Record<string, number>;
  to: Record<string, number>;
  duration: number;
  delay: number;
  ease: EaseFn;
  startTime: number;
  onUpdate?: (values: Record<string, number>) => void;
  onComplete?: () => void;
  completed: boolean;
}

// Timeline: ordered collection of tweens with position control.
export class Timeline {
  private tweens: Tween[] = [];
  private time = 0;
  private playing = false;
  private labels = new Map<string, number>(); // label → time
  private callbacks: { time: number; fn: () => void; fired: boolean }[] = [];
  private counter = 0;

  // Add a tween at current position (or absolute time).
  to(target: Record<string, number>, to: Record<string, number>, opts: {
    duration?: number; delay?: number; ease?: string; at?: number | string;
    onUpdate?: (v: Record<string, number>) => void; onComplete?: () => void;
  } = {}): this {
    const duration = opts.duration ?? 1;
    const delay = opts.delay ?? 0;
    const ease = Eases[opts.ease ?? 'power2'] ?? Eases.power2;
    const at = typeof opts.at === 'string' ? (this.labels.get(opts.at) ?? this.time) : (opts.at ?? this.time);
    const startTime = at + delay;
    const from: Record<string, number> = {};
    for (const key of Object.keys(to)) {
      from[key] = target[key] ?? 0;
    }
    this.tweens.push({
      id: `tween_${this.counter++}`,
      target, from, to,
      duration, delay, ease,
      startTime,
      onUpdate: opts.onUpdate, onComplete: opts.onComplete,
      completed: false,
    });
    return this;
  }

  // Add a label at current time.
  addLabel(name: string, at?: number): this {
    this.labels.set(name, at ?? this.time);
    return this;
  }

  // Add a callback at a specific time or label.
  call(fn: () => void, at?: number | string): this {
    let time: number;
    if (typeof at === 'string') {
      time = this.labels.get(at) ?? this.time;
    } else {
      time = at ?? this.time;
    }
    this.callbacks.push({ time, fn, fired: false });
    return this;
  }

  // Play/pause/seek.
  play(): this { this.playing = true; return this; }
  pause(): this { this.playing = false; return this; }
  seek(time: number): this { this.time = time; return this; }
  getTime(): number { return this.time; }
  isPlaying(): boolean { return this.playing; }

  // Total duration = latest tween end or label time.
  duration(): number {
    let max = 0;
    for (const t of this.tweens) {
      const end = t.startTime + t.duration;
      if (end > max) max = end;
    }
    for (const [, t] of this.labels) {
      if (t > max) max = t;
    }
    return max;
  }

  // Advance timeline by dt seconds.
  update(dt: number): void {
    if (!this.playing) return;
    this.time += dt;

    // Fire callbacks
    for (const cb of this.callbacks) {
      if (!cb.fired && this.time >= cb.time) {
        cb.fired = true;
        cb.fn();
      }
    }

    // Update tweens
    for (const tween of this.tweens) {
      if (tween.completed) continue;
      const localTime = this.time - tween.startTime;
      if (localTime < 0) continue; // not started yet (delay)

      const progress = Math.min(1, localTime / tween.duration);
      const eased = tween.ease(progress);

      const values: Record<string, number> = {};
      for (const key of Object.keys(tween.to)) {
        const from = tween.from[key] ?? 0;
        const to = tween.to[key];
        const v = from + (to - from) * eased;
        tween.target[key] = v;
        values[key] = v;
      }

      tween.onUpdate?.(values);

      if (progress >= 1) {
        tween.completed = true;
        tween.onComplete?.();
      }
    }
  }

  // Kill all tweens and reset.
  kill(): this {
    this.tweens = [];
    this.callbacks = [];
    this.time = 0;
    this.playing = false;
    return this;
  }

  // Get tween count for testing.
  get tweenCount(): number { return this.tweens.length; }
}

// Helper: create a simple tween on a target object.
export function tween(target: Record<string, number>, to: Record<string, number>, duration = 1, ease = 'power2'): Promise<void> {
  return new Promise((resolve) => {
    const tl = new Timeline().play();
    tl.to(target, to, { duration, ease, onComplete: resolve });
    // Drive the timeline manually
    const interval = setInterval(() => {
      tl.update(1 / 60);
      if (!tl.isPlaying()) {
        clearInterval(interval);
        resolve();
      }
    }, 16);
  });
}

// Sequence helper: run tweens one after another.
export function sequence(tweens: { target: Record<string, number>; to: Record<string, number>; duration: number; ease?: string }[]): Timeline {
  const tl = new Timeline();
  let pos = 0;
  for (const t of tweens) {
    tl.to(t.target, t.to, { duration: t.duration, ease: t.ease, at: pos });
    pos += t.duration;
  }
  return tl;
}
