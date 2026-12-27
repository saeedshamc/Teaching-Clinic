/**
 * Render loop implementations: requestAnimationFrame, fixed timestep,
 * and frame-rate independent animation.
 */

export interface LoopStats {
  fps: number;
  frameTime: number; // ms
  droppedFrames: number;
  totalFrames: number;
}

/** A frame-rate independent animation clock. */
export class AnimationClock {
  private lastTime = 0;
  private initialized = false;
  private accumulated = 0;
  private _fps = 0;
  private _frameTime = 0;
  private _droppedFrames = 0;
  private _totalFrames = 0;

  constructor(private readonly targetFPS = 60) {}

  /** Call once per frame with current timestamp (ms). */
  tick(now: number): { delta: number; alpha: number } {
    if (!this.initialized) {
      this.lastTime = now;
      this.initialized = true;
      return { delta: 0, alpha: 1 };
    }

    let delta = (now - this.lastTime) / 1000; // seconds
    this.lastTime = now;

    // Clamp to avoid spiral of death
    const maxDelta = 0.1;
    if (delta > maxDelta) {
      this._droppedFrames += Math.floor(delta / maxDelta) - 1;
      delta = maxDelta;
    }

    this.accumulated += delta;
    this._frameTime = delta * 1000;
    this._fps = 1000 / this._frameTime;
    this._totalFrames++;

    const fixedDt = 1 / this.targetFPS;
    const alpha = this.accumulated / fixedDt;
    return { delta, alpha };
  }

  get stats(): LoopStats {
    return {
      fps: this._fps,
      frameTime: this._frameTime,
      droppedFrames: this._droppedFrames,
      totalFrames: this._totalFrames,
    };
  }
}

/** Fixed timestep loop for physics/logic (decoupled from render). */
export class FixedTimestepLoop {
  private accumulator = 0;
  private lastTime = 0;
  private initialized = false;

  constructor(
    private readonly fixedDt: number, // e.g. 1/60
    private readonly maxSteps = 5
  ) {}

  /**
   * Call each frame. Returns number of fixed steps to run.
   * Call update() that many times, then render once.
   */
  step(now: number): number {
    if (!this.initialized) {
      this.lastTime = now;
      this.initialized = true;
      return 0;
    }
    let delta = (now - this.lastTime) / 1000;
    this.lastTime = now;

    // Clamp huge deltas (tab was hidden)
    if (delta > 0.25) delta = 0.25;

    this.accumulator += delta;
    let steps = 0;
    while (this.accumulator >= this.fixedDt && steps < this.maxSteps) {
      this.accumulator -= this.fixedDt;
      steps++;
    }
    // If we hit max steps, drop excess time to avoid spiral
    if (steps === this.maxSteps && this.accumulator > this.fixedDt) {
      this.accumulator = 0;
    }
    return steps;
  }

  get remaining(): number {
    return this.accumulator;
  }
}

/** WebGL vs WebGPU comparison data. */
export const BACKEND_COMPARISON = {
  webgl: {
    api: "WebGL 1/2",
    shadingLanguage: "GLSL ES 1.0/3.0",
    computeShaders: false,
    features: ["graphics pipeline", "vertex/fragment shaders", "textures", "FBO"],
    browserSupport: "universal",
    threejsSupport: "WebGLRenderer (mature)",
  },
  webgpu: {
    api: "WebGPU",
    shadingLanguage: "WGSL",
    computeShaders: true,
    features: ["graphics + compute", "bind groups", "storage buffers", "indirect draw"],
    browserSupport: "Chrome 113+, Edge 113+, Safari 18+, Firefox 141+",
    threejsSupport: "WebGPURenderer (new, TSL)",
  },
} as const;

/** Check if WebGPU is available (browser-side). */
export function isWebGPUAvailable(): boolean {
  return typeof navigator !== "undefined" && "gpu" in navigator;
}

/** Choose renderer based on capabilities and preference. */
export function chooseRenderer(
  preferWebGPU: boolean,
  webglAvailable: boolean,
  webgpuAvailable: boolean
): "webgpu" | "webgl" | "none" {
  if (preferWebGPU && webgpuAvailable) return "webgpu";
  if (webglAvailable) return "webgl";
  return "none";
}
