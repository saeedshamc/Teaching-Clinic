# راه‌حل تمرین‌های جلسهٔ ۸۶

## ۱. Dynamic import

```tsx
const Scene = dynamic(() => import('./Scene'), { ssr: false });
```

## ۲. 'use client'

```tsx
'use client';
export default function Scene() { return <Canvas>...</Canvas>; }
```

## ۳. WebGL detection

```tsx
const [webgl, setWebgl] = useState(false);
useEffect(() => {
  const c = document.createElement('canvas');
  setWebgl(!!c.getContext('webgl2'));
}, []);
return webgl ? <Canvas /> : <Fallback />;
```

## ۴. Loading fallback

```tsx
const Scene = dynamic(() => import('./Scene'), {
  ssr: false,
  loading: () => <div className="loader">Loading 3D...</div>,
});
```

## ۵. Bundle analysis

```bash
npm run build && npx @next/bundle-analyzer
```

## ۶. SEO layout

```tsx
<div>
  <h1>Product Name</h1>
  <p>Description for SEO</p>
  <Suspense fallback={<Loader />}>
    <Canvas />
  </Suspense>
</div>
```

## ۷. App Router

```tsx
// app/page.tsx (server)
import SceneClient from '@/components/SceneClient';
export default function Page() {
  return <SceneClient />;
}
// components/SceneClient.tsx (client)
'use client';
import { Canvas } from '@react-three/fiber';
```

## ۸. Optimization

```ts
// next.config.js
experimental: { optimizePackageImports: ['three', '@react-three/fiber'] }
// + dynamic import + suspense + lazy
```
