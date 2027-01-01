// Page/scene transitions — fade, wipe, morph between 3D scenes.

export type TransitionType = 'fade' | 'wipe' | 'slide' | 'zoom' | 'morph' | 'none';

export interface TransitionState {
  active: boolean;
  type: TransitionType;
  progress: number;    // 0..1
  direction: 'in' | 'out';
  duration: number;    // ms
}

export function createTransition(type: TransitionType = 'fade', duration = 500): TransitionState {
  return { active: false, type, progress: 0, direction: 'out', duration };
}

export function transitionStart(state: TransitionState, direction: 'in' | 'out' = 'out') {
  state.active = true;
  state.direction = direction;
  state.progress = direction === 'out' ? 0 : 1;
}

// Update transition progress.
export function transitionUpdate(state: TransitionState, dtMs: number): boolean {
  if (!state.active) return false;
  const delta = dtMs / state.duration;
  if (state.direction === 'out') {
    state.progress = Math.min(1, state.progress + delta);
  } else {
    state.progress = Math.max(0, state.progress - delta);
  }
  if ((state.direction === 'out' && state.progress >= 1) ||
      (state.direction === 'in' && state.progress <= 0)) {
    state.active = false;
    return true; // transition complete
  }
  return false;
}

// Get opacity for fade transition.
export function fadeOpacity(state: TransitionState): number {
  return state.direction === 'out' ? state.progress : 1 - state.progress;
}

// Get wipe position (0..1 across screen).
export function wipePosition(state: TransitionState): number {
  return state.progress;
}

// Get slide offset.
export function slideOffset(state: TransitionState, direction: 'left' | 'right' | 'up' | 'down' = 'left'): number {
  const p = state.progress;
  switch (direction) {
    case 'left': return p * 100;   // slide out to left
    case 'right': return -p * 100;
    case 'up': return p * 100;
    case 'down': return -p * 100;
  }
}

// Get zoom scale.
export function zoomScale(state: TransitionState): number {
  return state.direction === 'out' ? 1 - state.progress * 0.5 : 0.5 + state.progress * 0.5;
}

// Transition manager: orchestrate between scenes.
export class TransitionManager {
  private transition = createTransition('fade', 500);
  private pendingScene: string | null = null;
  private currentScene = 'scene1';

  get current() { return this.currentScene; }
  get pending() { return this.pendingScene; }
  get state() { return this.transition; }

  // Navigate to new scene.
  navigate(to: string, type: TransitionType = 'fade', duration = 500) {
    this.pendingScene = to;
    this.transition = createTransition(type, duration);
    transitionStart(this.transition, 'out');
  }

  // Update transition.
  update(dtMs: number): 'idle' | 'outro' | 'swap' | 'intro' {
    if (!this.transition.active) return 'idle';

    const done = transitionUpdate(this.transition, dtMs);

    if (this.transition.direction === 'out' && this.transition.progress >= 1) {
      // Swap scene at midpoint
      if (this.pendingScene) {
        this.currentScene = this.pendingScene;
        this.pendingScene = null;
      }
      transitionStart(this.transition, 'in');
      return 'swap';
    }

    if (done && this.transition.direction === 'in') {
      return 'idle';
    }

    return this.transition.direction === 'out' ? 'outro' : 'intro';
  }

  // Get current overlay opacity.
  getOverlayOpacity(): number {
    if (!this.transition.active) return 0;
    return fadeOpacity(this.transition);
  }
}

// Predefined transition presets.
export const TRANSITION_PRESETS: Record<string, { type: TransitionType; duration: number }> = {
  quick: { type: 'fade', duration: 200 },
  smooth: { type: 'fade', duration: 500 },
  dramatic: { type: 'zoom', duration: 800 },
  wipe: { type: 'wipe', duration: 600 },
  slide: { type: 'slide', duration: 400 },
};

// Scene loader state.
export type SceneLoadState = 'idle' | 'loading' | 'ready' | 'error';

export interface SceneLoader {
  state: SceneLoadState;
  progress: number;
  error?: string;
}

export function createSceneLoader(): SceneLoader {
  return { state: 'idle', progress: 0 };
}

export function sceneLoaderStart(loader: SceneLoader) {
  loader.state = 'loading';
  loader.progress = 0;
  loader.error = undefined;
}

export function sceneLoaderProgress(loader: SceneLoader, p: number) {
  loader.progress = Math.max(0, Math.min(1, p));
}

export function sceneLoaderDone(loader: SceneLoader) {
  loader.state = 'ready';
  loader.progress = 1;
}

export function sceneLoaderError(loader: SceneLoader, msg: string) {
  loader.state = 'error';
  loader.error = msg;
}
