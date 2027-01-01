# راه‌حل تمرین‌های جلسهٔ ۹۹

## ۱. Basic transition

```ts
const opacity = state.direction === 'out' ? state.progress : 1 - state.progress;
```

## ۲. Transition state

```ts
interface TransitionState {
  active: boolean; type: string; progress: number;
  direction: 'in' | 'out'; duration: number;
}
```

## ۳. Multiple types

```ts
// fade, wipe, slide, zoom — each with own progress function
```

## ۴. Transition manager

```ts
class TransitionManager {
  navigate(to: string) { /* start transition */ }
  update(dtMs: number) { /* advance, return state */ }
}
```

## ۵. Scene loader

```ts
interface SceneLoader { state: string; progress: number; error?: string; }
function sceneLoaderStart(l: SceneLoader) { l.state = 'loading'; }
function sceneLoaderDone(l: SceneLoader) { l.state = 'ready'; }
```

## ۶. Midpoint swap

```ts
if (state.direction === 'out' && state.progress >= 1) {
  currentScene = pendingScene;
  transitionStart(state, 'in');
}
```

## ۷. Complex transitions

```ts
// Multi-stage: fade out → morph → fade in
// Or: slide + zoom combined
```

## ۸. Performance

```ts
// Preload next scene
// Use GPU-friendly transitions (opacity, transform)
// Avoid layout thrashing
```
