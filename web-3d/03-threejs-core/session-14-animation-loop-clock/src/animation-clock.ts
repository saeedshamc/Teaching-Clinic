import * as THREE from "three";

/** Wrap THREE.Clock with pause/resume and FPS tracking. */
export class GameClock {
  private clock = new THREE.Clock();
  private paused = false;
  private pausedTime = 0;
  private fpsSamples: number[] = [];

  pause(): void {
    if (!this.paused) {
      this.paused = true;
      this.pausedTime = this.clock.getElapsedTime();
    }
  }

  resume(): void {
    if (this.paused) {
      this.paused = false;
      this.clock.start(); // restart clock
    }
  }

  /** Get delta time, returns 0 when paused. */
  getDelta(): number {
    if (this.paused) return 0;
    const delta = this.clock.getDelta();
    if (delta > 0) {
      this.fpsSamples.push(1 / delta);
      if (this.fpsSamples.length > 60) this.fpsSamples.shift();
    }
    return delta;
  }

  get elapsedTime(): number {
    return this.clock.getElapsedTime() - (this.paused ? this.pausedTime : 0);
  }

  get averageFPS(): number {
    if (this.fpsSamples.length === 0) return 0;
    return this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
  }
}

/** Fixed timestep updater for physics. */
export class FixedUpdate {
  private accumulator = 0;
  private lastTime = 0;
  private initialized = false;

  constructor(private readonly step: number = 1 / 60, private readonly maxSteps = 5) {}

  /** Returns number of fixed steps to run this frame. */
  update(now: number): number {
    if (!this.initialized) { this.lastTime = now; this.initialized = true; return 0; }
    let delta = (now - this.lastTime) / 1000;
    this.lastTime = now;
    if (delta > 0.25) delta = 0.25;
    this.accumulator += delta;
    let steps = 0;
    while (this.accumulator >= this.step && steps < this.maxSteps) {
      this.accumulator -= this.step;
      steps++;
    }
    return steps;
  }
}
