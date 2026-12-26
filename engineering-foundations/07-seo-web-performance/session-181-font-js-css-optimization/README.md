# جلسهٔ ۱۸۱ — Font, JavaScript & CSS Optimization

## اهداف یادگیری
- Font loading: font-display, preload, subsetting
- JavaScript: defer/async, code splitting, tree shaking
- CSS: critical CSS, minification, unused CSS removal
- Render-blocking resources
- Performance optimization strategy

## پیش‌نیازها
- session-180 (image optimization)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Font Optimization

### font-display

```css
@font-face {
  font-family: 'MyFont';
  src: url('font.woff2') format('woff2');
  font-display: swap;  /* show fallback immediately */
}
```

| Value | Behavior | CLS Risk |
|---|---|---|
| `auto` | Browser decides | Medium |
| `block` | Invisible text up to 3s | High |
| `swap` | Fallback → swap when loaded | Low |
| `fallback` | Short block, then swap | Low |
| `optional` | Use if cached | Lowest |

**Best:** `swap` برای most fonts، `optional` برای non-critical.

### Font Preloading

```html
<link rel="preload" href="font.woff2" as="font" type="font/woff2" crossorigin>
```

فقط critical fonts را preload کنید.

### Font Subsetting

```css
@font-face {
  font-family: 'MyFont';
  src: url('font-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF; /* Latin only */
}
```

Subset fonts با `unicode-range` — فقط glyphs لازم دانلود می‌شوند.

## مبحث ۲ — JavaScript Optimization

### defer vs async

```html
<!-- defer: execute after HTML parsed, in order -->
<script src="app.js" defer></script>

<!-- async: execute ASAP, out of order -->
<script src="analytics.js" async></script>

<!-- module: deferred by default -->
<script type="module" src="app.js"></script>
```

### Code Splitting

```javascript
// Route-based splitting
const AboutPage = lazy(() => import('./AboutPage'));
const Dashboard = lazy(() => import('./Dashboard'));
```

### Tree Shaking

```javascript
// Import only what you need
import { debounce } from 'lodash'; // not entire lodash
```

## مبحث ۳ — CSS Optimization

### Critical CSS

```html
<!-- Inline critical above-fold CSS -->
<style>/* critical CSS here */</style>

<!-- Defer non-critical CSS -->
<link rel="preload" as="style" href="styles.css" onload="this.rel='stylesheet'">
```

### Minification

```css
/* Before */
body { color: #ff0000; margin: 0px; padding: 0px; }

/* After */
body{color:red;margin:0;padding:0}
```

### Remove Unused CSS

```bash
# PurgeCSS
npx purgecss --css dist/*.css --content dist/*.html
```

## مبحث ۴ — Render-Blocking Resources

```
Render-blocking chain:
HTML → CSS → JS → Render

Optimized:
HTML → Critical CSS inline → Render
                ↓
         Deferred CSS/JS load async
```

## مبحث ۵ — کد

`src/asset_optimizer.py`:
- `FontInfo`, `FontOptimizer` — font analysis, issues, @font-face generation
- `ResourceInfo`, `JSOptimizer` — script analysis, defer/async, code splitting
- `CSSOptimizer` — stylesheet analysis, critical CSS, deferred CSS
- `PerformanceOptimizer` — unified page analysis

`src/test_asset_optimizer.py` — ۱۱ تست.

## مبحث ۶ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| FOIT/FOUT | Missing font-display | Add font-display: swap |
| Slow font load | No preload | Preload critical fonts |
| Large font file | No subsetting | Use unicode-range |
| Render-blocking JS | No defer/async | Add defer or async |
| Large bundle | No code splitting | Route-based splitting |
| Unused CSS | No purging | PurgeCSS/UnCSS |
| @import | Render-blocking | Inline or bundle |

## کد
- Asset optimizer برای fonts/JS/CSS — ۱۱ تست پاس

## بهترین Practices
- [ ] font-display: swap برای all fonts
- [ ] Preload فقط critical fonts
- [ ] Subset fonts با unicode-range
- [ ] defer برای scripts, async برای analytics
- [ ] Code split route-based
- [ ] Inline critical CSS
- [ ] Minify CSS/JS در production
- [ ] Purge unused CSS
- [ ] Avoid @import در CSS

## جمع‌بندی

Font، JavaScript و CSS optimization techniques را آموختید — font loading، code splitting، critical CSS.

**جلسهٔ بعدی:** session-182 — Caching & CDN

## لینک‌های مرتبط
- session-180 — image optimization
- session-182 — caching & CDN
- session-191 — Lighthouse & WebPageTest
- session-192 — performance budgets
