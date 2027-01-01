# راه‌حل تمرین‌های جلسهٔ ۱۵۰

## ۱. Config validation

```ts
const good = validateConfig(flagshipConfig);
good.valid === true;

const bad = validateConfig({ ...flagshipConfig, performance: { targetFPS: 20, ... } });
bad.valid === false;
bad.errors.includes('Target FPS too low (<30)');
```

## ۲. Budget report

```ts
const report = generateBudgetReport(flagshipConfig);
report.status === 'pass';
report.budget.drawCalls === 50;
report.actual.drawCalls <= report.budget.drawCalls;
```

## ۳. SEO checklist

```ts
const seo = generateSEOChecklist(flagshipConfig);
seo.length === 10;
seo.filter(i => i.status === 'pass').length > 5;
```

## ۴. Feature flags

```ts
const features = getEnabledFeatures(flagshipConfig);
features.includes('3d');
features.includes('xr');
features.includes('blog');
features.includes('analytics');
features.includes('shop') === false;
```

## ۵. Route manifest

```ts
const routes = generateRoutes(flagshipConfig);
routes[0] === { path: '/', component: 'HomePage' };
routes.some(r => r.path === '/blog');
routes.some(r => r.path === '/xr');
routes.some(r => r.path === '/shop') === false;
```

## ۶. Full config

```ts
const config: SiteConfig = {
  name: 'My Studio',
  domain: 'mystudio.com',
  description: '...',
  theme: 'dark',
  features: { '3d': true, xr: true, analytics: true, blog: true, shop: true },
  performance: { targetFPS: 60, maxDrawCalls: 50, maxTextureSize: 2048, lazyLoad3D: true, adaptiveQuality: true },
  seo: { title: '...', description: '...', keywords: [...], ogImage: '...', structuredData: true },
  accessibility: { reducedMotion: true, keyboardNav: true, screenReader: true, highContrast: true },
};
validateConfig(config).valid === true;
```

## ۷. Flagship site

این پروژهٔ اصلی دوره است. ساختار پیشنهادی:

```
flagship-site/
├── app/
│   ├── layout.tsx          # Root layout + providers
│   ├── page.tsx            # Home with hero 3D
│   ├── about/page.tsx
│   ├── work/page.tsx       # Portfolio grid
│   ├── blog/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Scene.tsx           # R3F canvas wrapper
│   ├── Hero3D.tsx          # Hero scene
│   ├── ProjectCard.tsx     # Portfolio item
│   └── UI.tsx              # HTML overlays
├── lib/
│   ├── config.ts           # SiteConfig
│   └── seo.ts              # Metadata helpers
├── public/
│   └── models/             # GLB assets
└── next.config.ts
```

نکات کلیدی:
- `dynamic(() => import('./Scene'), { ssr: false })` برای 3D
- `Suspense` + loading fallback
- `prefers-reduced-motion` media query
- JSON-LD structured data
- `vercel.json` برای headers

## ۸. Portfolio presentation

هر capstone را به‌صورت یک section در site قرار دهید:
- Live demo link
- Tech stack badges
- Screenshots/GIFs
- Case study description
