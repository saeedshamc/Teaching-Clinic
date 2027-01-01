# جلسهٔ ۹۹ — Page Transitions

## اهداف

- Transition بین 3D scenes.
- Fade, wipe, slide, zoom effects.
- Scene loading states.
- Transition orchestration.

## پیش‌نیاز

جلسهٔ ۹۸ (gestures-drag), جلسهٔ ۹۴ (scroll-driven-3d), جلسهٔ ۹۳ (gsap-timelines)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Page Transitions؟

وقتی کاربر بین صفحات/sceneها حرکت می‌کند، transition abrupt بودن experience را می‌شکند. Fade یا wipe حس continuity می‌دهد.

### Transition Types

| Type | Effect | Use Case |
|---|---|---|
| Fade | Opacity fade | Universal, subtle |
| Wipe | Curtain reveal | Dramatic |
| Slide | Horizontal/vertical | Navigation feel |
| Zoom | Scale in/out | Focus change |
| Morph | Shape blend | Complex, expensive |

### State Machine

```ts
interface TransitionState {
  active: boolean;
  type: TransitionType;
  progress: number;    // 0..1
  direction: 'in' | 'out';
  duration: number;    // ms
}
```

### Fade Transition

```ts
function fadeOpacity(state: TransitionState): number {
  return state.direction === 'out' ? state.progress : 1 - state.progress;
}
```

### Wipe / Slide / Zoom

```ts
function wipePosition(state: TransitionState): number { return state.progress; }
function slideOffset(state: TransitionState, dir: 'left' | 'right' | 'up' | 'down' = 'left'): number {
  const p = state.progress;
  return dir === 'left' ? p * 100 : dir === 'right' ? -p * 100 : dir === 'up' ? p * 100 : -p * 100;
}
function zoomScale(state: TransitionState): number {
  return state.direction === 'out' ? 1 - state.progress * 0.5 : 0.5 + state.progress * 0.5;
}
```

### Transition Manager

```ts
class TransitionManager {
  private transition: TransitionState;
  private pendingScene: string | null = null;
  private currentScene = 'scene1';

  navigate(to: string, type: TransitionType = 'fade', duration = 500) {
    this.pendingScene = to;
    this.transition = createTransition(type, duration);
    transitionStart(this.transition, 'out');
  }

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
    return this.transition.direction === 'out' ? 'outro' : 'intro';
  }
}
```

### Scene Loading

```ts
interface SceneLoader {
  state: 'idle' | 'loading' | 'ready' | 'error';
  progress: number;
  error?: string;
}
```

## کد مهم

```tsx
// Complete transition system
function SceneTransition({ onNavigate }: { onNavigate: (s: string) => void }) {
  const manager = useRef(new TransitionManager());
  const [scene, setScene] = useState('scene1');

  const navigate = (to: string) => {
    manager.current.navigate(to, 'fade', 500);
    onNavigate(to);
  };

  useFrame((_, delta) => {
    const state = manager.current.update(delta * 1000);
    if (state === 'swap') setScene(manager.current.current);
  });

  return (
    <>
      {scene === 'scene1' && <Scene1 />}
      {scene === 'scene2' && <Scene2 />}
      <TransitionOverlay opacity={manager.current.getOverlayOpacity()} />
      <button onClick={() => navigate('scene2')}>Next</button>
    </>
  );
}
```

## اشتباهات رایج

- ❌ Not handling scene swap at midpoint → jarring transition.
- ❌ Not preloading next scene → delay during transition.
- ❌ Too long transitions → feels sluggish.
- ❌ Not respecting prefers-reduced-motion → accessibility.
- ❌ Memory leak → not cleaning up old scenes.

## Design Notes

- Fade = universal. Wipe = dramatic. Slide = directional. Zoom = focus.
- Swap at midpoint = seamless. Preload = no delay.

## جمع‌بندی

- TransitionState = state machine.
- Types = fade/wipe/slide/zoom.
- Manager = orchestration.
- Loader = async scene loading.
- Midpoint swap = seamless.

## جلسهٔ بعد

جلسهٔ ۱۰۰ — Audio-Reactive Motion (آخر Animation & Interaction).

## لینک‌ها

- جلسهٔ ۹۸ — gestures-drag
- جلسهٔ ۹۴ — scroll-driven-3d
- جلسهٔ ۹۳ — gsap-timelines
- جلسهٔ ۸۳ — suspense-loading
