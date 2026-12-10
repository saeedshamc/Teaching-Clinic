# پاسخ‌ها

## آسان
1. `cd src && npm run build` — خروجی: `dist/renderer/assets/*.js`
2. `manualChunks: { vendor: ['react','react-dom'] }`

## متوسط
3. ```js
   const Chart = lazy(() => import('./Chart'));
   <Suspense fallback={<Spinner/>}><Chart/></Suspense>
   ```
4. `npm install lodash-es` + `import debounce from 'lodash-es/debounce'` — tree shaking فعال می‌شود.

## سخت
5. `npm install -D rollup-plugin-visualizer` + `plugins: [visualizer()]` در vite.config
6. `<link rel="modulepreload" href="/assets/vendor-*.js">` در index.html
