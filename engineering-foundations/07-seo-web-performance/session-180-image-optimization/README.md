# جلسهٔ ۱۸۰ — Image Optimization

## اهداف یادگیری
- Image formats: JPEG vs PNG vs WebP vs AVIF vs SVG
- Compression و size optimization
- Responsive images با srcset و sizes
- Lazy loading
- `<picture>` element
- Image CDN و delivery optimization

## پیش‌نیازها
- session-179 (INP/CLS fixes)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Image Formats Comparison

| Format | Best For | Compression | Browser Support |
|---|---|---|---|
| JPEG | Photos | Good | 100% |
| PNG | Graphics, transparency | Poor (large) | 100% |
| WebP | Photos + graphics | Excellent (~25% smaller) | 97%+ |
| AVIF | Photos | Best (~40% smaller) | 90%+ |
| SVG | Icons, logos | Vector (tiny) | 100% |
| GIF | Simple animation | Poor | 100% |

**Rule:** WebP برای بیشتر تصاویر، AVIF برای hero/LCP images، SVG برای icons/logos.

## مبحث ۲ — Responsive Images

```html
<picture>
  <source srcset="hero-320.avif 320w, hero-640.avif 640w, hero-960.avif 960w" type="image/avif">
  <source srcset="hero-320.webp 320w, hero-640.webp 640w, hero-960.webp 960w" type="image/webp">
  <img src="hero-960.jpg" srcset="hero-320.jpg 320w, hero-640.jpg 640w, hero-960.jpg 960w"
       sizes="(min-width: 1200px) 50vw, (min-width: 768px) 75vw, 100vw"
       alt="Hero" width="960" height="540" loading="lazy">
</picture>
```

**srcset** — لیست URLها با width descriptor (`320w`)
**sizes** — CSS media conditions برای انتخاب image size

## مبحث ۳ — Lazy Loading

```html
<!-- Below fold: lazy load -->
<img src="photo.jpg" loading="lazy" width="800" height="600">

<!-- Above fold / LCP: eager load -->
<img src="hero.jpg" loading="eager" fetchpriority="high" width="1200" height="630">
```

**Never lazy load LCP image** — delays LCP.

## مبحث ۴ — Image CDN

```
Original: https://example.com/images/photo.jpg (2MB)
CDN:      https://cdn.example.com/images/photo.jpg?w=800&format=webp&q=80 (50KB)
```

CDN features:
- Automatic format conversion (WebP/AVIF)
- Resize on-the-fly
- Edge caching
- Compression

## مبحث ۵ — کد

`src/image_optimizer.py`:
- `ImageInfo` — image metadata
- `ImageOptimizer` — format detection, analysis, srcset/sizes generation, lazy load decisions
- `ResponsiveImageGenerator` — `<picture>` element generation
- `ImageAnalyzer` — extract and analyze images from HTML

`src/test_image_optimizer.py` — ۱۲ تست.

## مبحث ۶ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Large images | No compression | Use WebP/AVIF + CDN |
| Wrong format | JPEG for icons | SVG for icons/logos |
| No responsive | Single size | srcset + sizes |
| Lazy LCP | `loading="lazy"` on hero | Remove lazy from LCP |
| No dimensions | Missing width/height | Add attributes |
| Huge PNG | PNG for photos | Convert to WebP |

## کد
- Image optimizer + responsive generator — ۱۲ تست پاس

## بهترین Practices
- [ ] WebP برای photos, AVIF برای LCP
- [ ] SVG برای icons و logos
- [ ] srcset + sizes برای responsive
- [ ] loading="lazy" برای below-fold
- [ ] Never lazy load LCP image
- [ ] Explicit width/height
- [ ] CDN برای delivery
- [ ] Compress before upload

## جمع‌بندی

Image optimization techniques را آموختید — formats، responsive images، lazy loading، و CDN.

**جلسهٔ بعدی:** session-181 — Font, JS & CSS Optimization

## لینک‌های مرتبط
- session-178 — LCP fixes
- session-182 — caching & CDN
- session-191 — Lighthouse & WebPageTest
