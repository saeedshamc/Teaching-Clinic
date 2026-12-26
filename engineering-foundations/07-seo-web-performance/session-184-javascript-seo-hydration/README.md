# جلسهٔ ۱۸۴ — JavaScript SEO & Hydration

## اهداف یادگیری
- چگونه Google JavaScript را render می‌کند
- CSR vs SSR برای SEO
- Hydration چیست و چرا مهم است
- Dynamic rendering برای bots
- Prerendering strategies
- JS SEO best practices

## پیش‌نیازها
- session-183 (rendering strategies)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Google و JavaScript Rendering

```
Crawl → Index HTML → Render queue → Execute JS → See content
```

Googlebot JS را render می‌کند ولی:
- **دیرتر** از HTML — ممکن است روزها/هفته‌ها طول بکشد
- **Resource constrained** — ممکن است JS کامل اجرا نشود
- **Second wave indexing** — ابتدا HTML index می‌شود، بعد render

**نتیجه:** محتوای فقط-JS ممکن است دیر index شود یا هرگز index نشود.

## مبحث ۲ — CSR SEO Problems

```javascript
// Bad: content only in JS
useEffect(() => {
  fetch('/api/posts').then(r => r.json()).then(posts => {
    setPosts(posts); // Content rendered client-side only
  });
}, []);
```

Problems:
- Googlebot ممکن است JS را render نکند
- Content در initial HTML نیست
- Meta tags ممکن است JS-injected باشند
- Structured data ممکن است render نشود

## مبحث ۳ — Hydration

Hydration = اتصال event handlers به server-rendered HTML.

```
Server: HTML with content → Client: JS takes over → Interactive
```

**Hydration mismatch:** وقتی server HTML ≠ client render → React warning + potential bugs.

```javascript
// Causes of mismatch:
// - Date.now() in render
// - Math.random() in render
// - Browser-only APIs in render (window, document)
// - Different data between server/client
```

## مبحث ۴ — Dynamic Rendering

برای CSR apps که SEO نیاز دارند — serve different HTML به bots:

```javascript
// middleware.js
const BOT_UA = /googlebot|bingbot|.../i;

export function middleware(request) {
  const userAgent = request.headers.get('user-agent');
  if (BOT_UA.test(userAgent)) {
    // Serve prerendered HTML
    return Response.rewrite('/prerendered' + request.nextUrl.pathname);
  }
  return Response.next();
}
```

**Tools:** Prerender.io, Rendertron, Puppeteer-based services.

## مبحث ۵ — Prerendering

```javascript
// Generate static HTML for bots
const puppeteer = require('puppeteer');

async function prerender(url) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle0' });
  const html = await page.content();
  await browser.close();
  return html;
}
```

## مبحث ۶ — کد

`src/js_seo.py`:
- `JSResource` — JS resource info
- `HydrationIssue` — hydration mismatch
- `JSSEOAnalyzer` — analyze HTML for JS SEO issues, check hydration, generate dynamic rendering
- `JSSHydration` — hydration strategies and checklist

`src/test_js_seo.py` — ۱۰ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Content not indexed | CSR only | Use SSR/SSG or dynamic rendering |
| Meta tags missing | JS-injected | Server-render meta tags |
| Hydration mismatch | Server/client differ | Consistent rendering |
| Structured data missing | JS-rendered | Server-render JSON-LD |
| Slow indexing | JS render queue | SSR/SSG for critical pages |

## کد
- JS SEO analyzer + dynamic rendering — ۱۰ تست پاس

## بهترین Practices
- [ ] Content در initial HTML برای SEO pages
- [ ] Meta tags server-rendered
- [ ] Structured data server-rendered
- [ ] Avoid hydration mismatches
- [ ] Dynamic rendering برای CSR apps
- [ ] Test with JS disabled
- [ ] Monitor indexing in GSC
- [ ] Use SSR/SSG برای content-heavy pages

## جمع‌بندی

JavaScript SEO و hydration challenges را آموختید — CSR problems، dynamic rendering، و best practices.

**جلسهٔ بعدی:** session-185 — Next.js Metadata API

## لینک‌های مرتبط
- session-183 — rendering strategies
- session-185 — Next.js metadata
- session-186 — Next.js sitemaps/OG
- session-194 — SEO audit report
