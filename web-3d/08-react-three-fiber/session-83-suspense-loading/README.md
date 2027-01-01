# جلسهٔ ۸۳ — Suspense & Loading UX

## اهداف

- React Suspense برای asset loading.
- `useProgress` از drei.
- Loading screens و progress bars.
- Error boundaries.

## پیش‌نیاز

جلسهٔ ۷۷ (r3f-fundamentals), جلسهٔ ۲۴ (loaders-loading-manager)

## مدت

۱ ساعت

## تئوری

### Suspense Pattern

```tsx
import { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/model.glb'); // suspends until loaded
  return <primitive object={scene} />;
}

function Scene() {
  return (
    <Suspense fallback={<Loader />}>
      <Model />
    </Suspense>
  );
}
```

### useProgress

```tsx
import { useProgress } from '@react-three/drei';

function Loader() {
  const { progress, active } = useProgress();
  if (!active) return null;
  return (
    <div className="loader">
      <div style={{ width: `${progress}%` }} />
      {progress.toFixed(0)}%
    </div>
  );
}
```

### Loading Screen Component

```tsx
function LoadingScreen() {
  const { progress, active, errors } = useProgress();
  if (!active && errors.length === 0) return null;
  return (
    <div className="loading-screen">
      {errors.length > 0 ? (
        <p>Failed to load assets. Please refresh.</p>
      ) : (
        <>
          <div className="progress-bar">
            <div style={{ width: `${progress}%` }} />
          </div>
          <p>{progress.toFixed(0)}% loaded</p>
        </>
      )}
    </div>
  );
}
```

### Error Boundaries

```tsx
class SceneErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <ErrorFallback />;
    return this.props.children;
  }
}

<SceneErrorBoundary>
  <Suspense fallback={<Loader />}>
    <Scene />
  </Suspense>
</SceneErrorBoundary>
```

### Preloading

```tsx
import { useGLTF, Preload } from '@react-three/drei';

function App() {
  return (
    <Canvas>
      <Scene />
      <Preload all /> {/* preload everything */}
      {/* or specific: <Preload all={false} files="/model.glb" /> */}
    </Canvas>
  );
}
```

## کد مهم

```tsx
// Progressive loading with multiple assets
<Suspense fallback={<LoadingScreen />}>
  <Environment files="/hdri.hdr" />
  <Model url="/model.glb" />
  <Model url="/model2.glb" />
</Suspense>

// Custom loading state
const { active, progress } = useProgress();
useEffect(() => {
  if (!active) onReady();
}, [active]);
```

## اشتباهات رایج

- ❌ No Suspense boundary → white screen.
- ❌ Not handling errors → broken UX.
- ❌ Loading everything at once → long wait.
- ❌ No preload → delayed interaction.
- ❌ Progress bar without percentage → poor UX.

## Design Notes

- Loading = first impression.
- Progress bar = transparency.
- Skeleton screen = perceived speed.
- Error message = graceful failure.
- Preload = instant feel.

## جمع‌بندی

- Suspense = declarative loading.
- useProgress = loading state.
- Error boundary = error handling.
- Preload = performance.
- Loading UX = user trust.

## جلسهٔ بعد

جلسهٔ ۸۴ — R3F Performance Patterns (آخر R3F I).

## لینک‌ها

- جلسهٔ ۷۷ — r3f-fundamentals
- جلسهٔ ۲۴ — loaders-loading-manager
- جلسهٔ ۳۹ — render-targets-clipping
