# جلسهٔ ۸۶ — R3F در Next.js

## اهداف

- integrate کردن React Three Fiber در Next.js App Router.
- SSR pitfalls و راه‌حل‌ها.
- Client-only rendering و dynamic imports.
- Bundle splitting برای three.js.

## پیش‌نیاز

جلسهٔ ۸۵ (r3f-physics-rapier), جلسهٔ ۸۴ (r3f-performance-patterns)

## مدت

۱٫۵ ساعت

## تئوری

### مشکل اصلی

`Canvas` از R3F در render از browser APIs استفاده می‌کند (WebGL context، `window`). در Next.js با SSR، کامپوننت روی server render می‌شود و این APIها وجود ندارند → crash.

### راه‌حل ۱: Dynamic Import با ssr:false

```tsx
// app/scene/page.tsx
'use client';
import dynamic from 'next/dynamic';

const Scene = dynamic(() => import('@/components/Scene'), {
  ssr: false,
  loading: () => <div>Loading 3D...</div>,
});

export default function Page() {
  return <Scene />;
}
```

### راه‌حل ۲: 'use client' + Lazy Loading

```tsx
// components/SceneClient.tsx
'use client';
import { Canvas } from '@react-three/fiber';

export default function SceneClient() {
  return (
    <Canvas>
      <mesh><boxGeometry /><meshStandardMaterial /></mesh>
    </Canvas>
  );
}
```

### راه‌حل ۳: Conditional Rendering

```tsx
'use client';
import { useEffect, useState } from 'react';

export default function Scene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div>Loading...</div>;

  return <Canvas>...</Canvas>;
}
```

### WebGL Feature Detection

```tsx
function useWebGL() {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const canvas = document.createElement('canvas');
    setSupported(!!canvas.getContext('webgl2'));
  }, []);
  return supported;
}
```

### Bundle Splitting

```ts
// next.config.js — keep three.js out of main bundle
module.exports = {
  experimental: {
    optimizePackageImports: ['three', '@react-three/fiber', '@react-three/drei'],
  },
};
```

## کد مهم

```tsx
// Complete pattern: client-only Canvas with fallback
'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const Canvas = dynamic(() => import('./Canvas3D'), { ssr: false });

export default function ProductViewer() {
  return (
    <div className="viewer">
      <h1>Product</h1>           {/* SEO-friendly HTML */}
      <p>Description...</p>
      <Suspense fallback={<Loader />}>
        <Canvas />
      </Suspense>
    </div>
  );
}
```

## اشتباهات رایج

- ❌ Importing Canvas in server component → crash.
- ❌ Not using ssr:false → hydration mismatch.
- ❌ three.js in main bundle → slow initial load.
- ❌ No fallback → white screen during load.
- ❌ Accessing window in render → SSR error.

## Design Notes

- SSR = HTML for SEO, Canvas = client-only.
- dynamic import = code splitting.
- 'use client' = client boundary.
- Suspense = loading state.
- Feature detection = graceful fallback.

## جمع‌بندی

- Always use `ssr: false` for Canvas.
- 'use client' for interactive 3D.
- Dynamic import for code splitting.
- Feature detect WebGL.
- Provide HTML fallback for SEO.

## جلسهٔ بعد

جلسهٔ ۸۷ — Reusable 3D Components.

## لینک‌ها

- جلسهٔ ۸۵ — r3f-physics-rapier
- جلسهٔ ۸۴ — r3f-performance-patterns
- جلسهٔ ۷۷ — r3f-fundamentals
