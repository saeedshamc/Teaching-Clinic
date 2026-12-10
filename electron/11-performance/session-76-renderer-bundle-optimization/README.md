# جلسه ۷۶ — بهینه‌سازی Renderer و Bundle

## اهداف یادگیری
- چرا bundle size مهم است در Electron
- code splitting و lazy loading در renderer
- tree shaking
- Vite/Rollup configuration برای production
- asset optimization (images, fonts)
- measuring bundle size

## پیش‌نیازها
- جلسه ۲۶: Vite در Electron
- جلسه ۲۷-۲۹: React/Vue/Tailwind

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا Bundle Size مهم است؟

- Startup time: parser باید JS را compile کند
- Memory: bundle در heap قرار می‌گیرد
- IPC overhead: لود شدن modules

## اندازه‌گیری

```bash
# Vite build output
npm run build
#Look for: dist/renderer/assets/index-*.js  245.67 kB │ gzip: 78.23 kB
```

```js
// در renderer — runtime bundle info
console.log('JS heap:', performance.memory.usedJSHeapSize / 1048576, 'MB');
```

## تکنیک‌های بهینه‌سازی

### ۱. Code Splitting (dynamic import)

```js
// بد: همه را upfront
import { Chart } from './chart';
import { Editor } from './editor';
import { Settings } from './settings';

// خوب: lazy load
async function openChart() {
  const { Chart } = await import('./chart');
  Chart.render();
}
```

### ۲. Tree Shaking

```js
// بد: import کل library
import _ from 'lodash';
_.debounce(fn, 100);

// خوب: import فقط آنچه لازم است
import debounce from 'lodash/debounce';
debounce(fn, 100);

// یا better: native debounce
function debounce(fn, ms) { /* ... */ }
```

### ۳. Vite config

```js
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          charts: ['chart.js'],
        },
      },
    },
    chunkSizeWarningLimit: 500, // kB
    minify: 'esbuild', // faster than terser
  },
};
```

### ۴. Asset Optimization

```js
// Images: WebP/AVIF به‌جای PNG/JPG
// Fonts: subset فقط glyphهای لازم
// SVG: inline برای iconهای کوچک
```

### ۵. CSS Optimization

```css
/* Purge unused CSS در production */
/* Tailwind: فقط utilityهای استفاده‌شده در build می‌مانند */
```

## کد جلسه
`src/` — یک Vite project با:
- چند module بزرگ که lazy load می‌شوند
- `manualChunks` config
- bundle size report
- before/after comparison

## نکات
- `manualChunks` برای vendor splitting
- `dynamic import()` برای routes/features
- `/* webpackChunkName */` برای named chunks (Vite هم پشتیبانی می‌کند)
- Source maps در production غیرفعال (`build.sourcemap: false`)

## خطاهای رایج
- `import * as` به‌جای named imports → tree shaking نمی‌شود
- Circular dependencies → bundle بزرگ‌تر
- `moment.js` به‌جای `date-fns` → ۳۰۰kb اضافه
- Source maps در production → memory + file size

## جمع‌بندی
- Measure first: `npm run build` output را ببینید
- Code split برای features بزرگ
- Tree shake dependencies
- Vendor chunks برای caching
- جلسه بعد: Performance Capstone
