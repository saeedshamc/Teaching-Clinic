// Scroll-driven 3D animation system — maps scroll progress to scene transforms.

export interface ScrollState {
  scrollY: number;        // current scroll position (px)
  scrollHeight: number;   // total scrollable height (px)
  viewportHeight: number; // visible height (px)
  progress: number;       // 0..1 scroll progress
  velocity: number;       // scroll velocity (px/frame)
}

export function createScrollState(): ScrollState {
  return { scrollY: 0, scrollHeight: 0, viewportHeight: 0, progress: 0, velocity: 0 };
}

// Compute scroll progress 0..1.
export function scrollProgress(state: ScrollState): number {
  const max = state.scrollHeight - state.viewportHeight;
  if (max <= 0) return 0;
  return Math.max(0, Math.min(1, state.scrollY / max));
}

// Update state from DOM measurements.
export function updateScrollState(state: ScrollState, scrollY: number, scrollHeight: number, viewportHeight: number, lastScrollY?: number): void {
  state.scrollY = scrollY;
  state.scrollHeight = scrollHeight;
  state.viewportHeight = viewportHeight;
  state.progress = scrollProgress(state);
  state.velocity = lastScrollY !== undefined ? scrollY - lastScrollY : 0;
}

// Map scroll progress to a value range with easing.
export function scrollMap(
  progress: number,
  inputMin: number,
  inputMax: number,
  outputMin: number,
  outputMax: number,
  ease?: (t: number) => number
): number {
  const t = Math.max(0, Math.min(1, (progress - inputMin) / (inputMax - inputMin)));
  const eased = ease ? ease(t) : t;
  return outputMin + (outputMax - outputMin) * eased;
}

// Common easings for scroll.
export const scrollEases = {
  linear: (t: number) => t,
  easeInOut: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  easeOut: (t: number) => 1 - Math.pow(1 - t, 3),
  easeIn: (t: number) => t * t * t,
};

// Camera path: interpolate position along scroll.
export interface CameraKeyframe {
  scroll: number;      // 0..1 scroll position
  position: [number, number, number];
  lookAt: [number, number, number];
}

export function interpolateCameraPath(
  keyframes: CameraKeyframe[],
  scroll: number
): { position: [number, number, number]; lookAt: [number, number, number] } {
  if (keyframes.length === 0) return { position: [0, 0, 0], lookAt: [0, 0, 0] };
  if (keyframes.length === 1) return { position: keyframes[0].position, lookAt: keyframes[0].lookAt };

  // Find surrounding keyframes
  let i = 0;
  while (i < keyframes.length - 1 && keyframes[i + 1].scroll < scroll) i++;
  const a = keyframes[i];
  const b = keyframes[Math.min(i + 1, keyframes.length - 1)];

  if (scroll <= a.scroll) return { position: a.position, lookAt: a.lookAt };
  if (scroll >= b.scroll) return { position: b.position, lookAt: b.lookAt };

  const t = (scroll - a.scroll) / (b.scroll - a.scroll);
  const lerp = (arr1: number[], arr2: number[]) => arr1.map((v, idx) => v + (arr2[idx] - v) * t);

  return {
    position: lerp(a.position, b.position) as [number, number, number],
    lookAt: lerp(a.lookAt, b.lookAt) as [number, number, number],
  };
}

// Scene transition: fade between scenes based on scroll.
export interface SceneTransition {
  scene: number;
  startScroll: number;  // 0..1
  endScroll: number;    // 0..1
}

export function currentSceneIndex(transitions: SceneTransition[], scroll: number): number {
  for (let i = transitions.length - 1; i >= 0; i--) {
    if (scroll >= transitions[i].startScroll) return i;
  }
  return 0;
}

export function sceneOpacity(transitions: SceneTransition[], scroll: number, sceneIndex: number): number {
  const t = transitions[sceneIndex];
  if (!t) return 0;
  if (scroll < t.startScroll) return 0;
  if (scroll > t.endScroll) return 0;
  const duration = t.endScroll - t.startScroll;
  if (duration <= 0) return 1;
  const local = (scroll - t.startScroll) / duration;
  // Fade in first half, fade out second half
  if (local < 0.5) return local * 2;
  return (1 - local) * 2;
}

// Scroll velocity for motion blur / effects.
export function scrollVelocity(state: ScrollState): number {
  return Math.abs(state.velocity);
}

// Smooth scroll value (lerp toward target).
export class ScrollSmoother {
  private current = 0;
  private target = 0;

  setTarget(v: number) { this.target = v; }
  update(dt: number, speed = 5): number {
    this.current += (this.target - this.current) * Math.min(1, dt * speed);
    return this.current;
  }
  get value() { return this.current; }
  snap() { this.current = this.target; }
}
