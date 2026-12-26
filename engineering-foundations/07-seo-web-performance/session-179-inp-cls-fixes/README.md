# جلسهٔ ۱۹ — INP & CLS Fixes: Interaction & Stability Optimization

## اهداف یادگیری
- INP (Interaction to Next Paint) — جایگزین FID
- CLS (Cumulative Layout Shift) — visual stability
- شناسایی و رفع علل INP
- شناسایی و رفع علل CLS
- Web Vitals debugging techniques

## پیش‌نیازها
- session-178 (LCP fixes)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — INP چیست

INP (Interaction to Next Paint) responsiveness را می‌سنجد — چقدر طول می‌کشد تا صفحه به interaction کاربر (click, tap, keydown) پاسخ دهد.

```
INP = Input Delay + Processing Time + Presentation Delay
Good: ≤ 200ms | Needs improvement: 200-500ms | Poor: > 500ms
```

**INP vs FID:** FID فقط اولین interaction را می‌سنجد. INP **همهٔ interactions** در کل session را می‌سنجد (p98).

## مبحث ۲ — علل INP

| علت | مثال | Fix |
|---|---|---|
| Long tasks | Loop سنگین، JSON.parse بزرگ | Web Workers, chunking |
| DOM manipulation | appendChild در event handler | Batch updates, rAF |
| Layout thrashing | offsetWidth در loop | Batch reads/writes |
| Unthrottled events | scroll/mousemove بدون throttle | Debounce/throttle |
| Heavy JS | Large bundle | Code splitting |

## مبحث ۳ — INP Fixes

### Fix 1: Break Long Tasks

```javascript
// Bad: blocks main thread
for (let i = 0; i < 10000; i++) {
  processItem(items[i]);
}

// Good: yield to main thread
async function processChunked(items, chunkSize = 100) {
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    chunk.forEach(processItem);
    await new Promise(r => setTimeout(r, 0)); // yield
  }
}
```

### Fix 2: Debounce/Throttle Events

```javascript
// Bad: fires on every scroll
window.addEventListener('scroll', () => {
  updateUI(); // expensive
});

// Good: throttled
document.addEventListener('scroll', throttle(() => {
  updateUI();
}, 100));
```

### Fix 3: Web Workers

```javascript
// Heavy computation off main thread
const worker = new Worker('compute.js');
worker.postMessage({data: largeArray});
worker.onmessage = (e) => {
  updateUI(e.data);
};
```

## مبحث ۴ — CLS چیست

CLS (Cumulative Layout Shift) اندازه می‌گیرد چقدر محتوای صفحه بدون اجازهٔ کاربر جابه‌جا می‌شود.

```
CLS = مجموع همهٔ layout shifts (بدون recent input)
Good: ≤ 0.1 | Needs improvement: 0.1-0.25 | Poor: > 0.25
```

## مبحث ۵ — علل CLS

| علت | مثال | Fix |
|---|---|---|
| Images no dimensions | `<img>` بدون width/height | Add width/height attrs |
| Iframes no dimensions | `<iframe>` بدون size | Add width/height یا aspect-ratio |
| Ads/embeds | Ad inserted above content | Reserve space |
| Dynamic content | AJAX content above fold | Reserve space |
| Fonts FOIT/FOUT | Font swap causes shift | font-display: swap |
| Late-loading content | Banner appears late | Reserve space |

## مبحث ۶ — CLS Fixes

### Fix 1: Image Dimensions

```html
<!-- Bad: causes CLS -->
<img src="photo.jpg">

<!-- Good: reserved space -->
<img src="photo.jpg" width="800" height="600">

<!-- Better: responsive with aspect-ratio -->
<img src="photo.jpg" width="800" height="600" style="width:100%;height:auto">
```

### Fix 2: Reserve Ad Space

```css
.ad-container {
  min-height: 250px; /* reserve space */
  /* or */
  aspect-ratio: 4 / 3;
}
```

### Fix 3: Font Loading

```css
@font-face {
  font-family: 'MyFont';
  src: url('font.woff2') format('woff2');
  font-display: swap; /* prevents FOIT */
}
```

## مبحث ۷ — کد

`src/performance_fixes.py`:
- `LayoutShift`, `InteractionEvent` — data structures
- `CLSAnalyzer` — calculate CLS, identify causes, generate fixes
- `INPAnalyzer` — analyze interactions (p98), identify JS causes, generate fixes

`src/test_performance_fixes.py` — ۱۰ تست.

## مبحث ۸ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| CLS from images | No dimensions | Add width/height |
| CLS from ads | No reserved space | min-height/aspect-ratio |
| INP high | Long tasks | Web Workers, chunking |
| INP from events | No throttle | Debounce/throttle |
| Font shift | No font-display | Add font-display: swap |
| Dynamic content | No space reserved | Reserve before injection |

## کد
- CLS + INP analyzers with fixes — ۱۰ تست پاس

## بهترین Practices
- [ ] Measure INP with real interactions (p98)
- [ ] Break long tasks > 50ms
- [ ] Use Web Workers for heavy computation
- [ ] Debounce/throttle high-frequency events
- [ ] Add width/height to all images/iframes
- [ ] Reserve space for ads/embeds
- [ ] Use font-display: swap
- [ ] Batch DOM reads before writes

## جمع‌بندی

INP و CLS optimization techniques را آموختید — interaction responsiveness و visual stability fixes.

**جلسهٔ بعدی:** Phase 11 starts — session-180 — Image Optimization

## لینک‌های مرتبط
- session-177 — CWV overview
- session-178 — LCP fixes
- session-180 — image optimization
- session-181 — font/JS/CSS optimization
