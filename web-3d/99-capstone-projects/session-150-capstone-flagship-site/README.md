# جلسهٔ ۱۵۰ — Capstone نهایی: Flagship Production Site

## اهداف

- Complete flagship production site با همهٔ آنچه آموخته‌اید.
- Next.js + React Three Fiber architecture.
- Performance budget و validation.
- SEO checklist.
- Accessibility checklist.
- Deployment checklist.
- Feature flags و route manifest.

## پیش‌نیاز

جلسهٔ ۱۴۹ (capstone-webxr-game) — این آخرین جلسهٔ دوره است.

## مدت

۳ ساعت

## تئوری

### Flagship Site Architecture

```
Next.js App Router
├── app/           # Routes + layouts
├── components/    # React components + R3F
├── lib/           # Utilities, configs
├── public/        # Static assets, models
└── styles/        # CSS/Tailwind
```

### Performance Budget

| Metric | Target | Check |
|---|---|---|
| Draw calls | <50 | `renderer.info` |
| Triangles | <500K | geometry count |
| Textures | <50 | `renderer.info.memory` |
| JS bundle | <500KB | build analysis |
| Total page | <1MB | Lighthouse |

### SEO for 3D Sites

- Real HTML content alongside canvas.
- Server-rendered text.
- Metadata + structured data (JSON-LD).
- LCP optimization: lazy-load 3D below fold.

### Accessibility

- `prefers-reduced-motion` → disable animations.
- Keyboard alternatives for 3D interactions.
- Text alternatives for canvas content.
- High contrast mode.

### Deployment

- Vercel/Netlify برای Next.js.
- CDN برای 3D assets.
- Caching headers: `immutable` برای hashed assets.
- Compression: Brotli/gzip.
- Monitoring: error tracking + analytics.

## کد مهم

```ts
const config: SiteConfig = {
  name: 'Aurora Studio',
  features: { '3d': true, xr: true, analytics: true, blog: true, shop: false },
  performance: { targetFPS: 60, maxDrawCalls: 50, lazyLoad3D: true, adaptiveQuality: true },
  seo: { title: '...', description: '...', structuredData: true },
  accessibility: { reducedMotion: true, keyboardNav: true, screenReader: true },
};

const validation = validateConfig(config); // errors + warnings
const budget = generateBudgetReport(config); // pass/warn/fail
const seo = generateSEOChecklist(config);
const a11y = generateA11yChecklist(config);
```

## چک‌لیست نهایی تحویل

- [ ] Performance budget validated
- [ ] SEO checklist all pass/warn
- [ ] Accessibility checklist all pass
- [ ] Production build succeeds
- [ ] Lighthouse score >90
- [ ] Core Web Vitals green
- [ ] No console errors
- [ ] Mobile tested
- [ ] Fallbacks working (no WebGL/XR)
- [ ] Deployed + monitored

## اشتباهات رایج

- ❌ 3D blocks LCP → lazy load.
- ❌ No fallback → blank screen.
- ❌ No monitoring → silent failures.
- ❌ Skipping a11y → legal/ethical issues.
- ❌ Over-engineering → slow load.

## Design Notes

- Flagship = everything works together.
- Performance = user experience.
- SEO = discoverability.
- A11y = inclusivity.
- Monitoring = production confidence.

## جمع‌بندی — پایان دوره

شما ۱۵۰ جلسه را گذراندید:

| Phase | Sessions | Topics |
|---|---|---|
| 1 | ۱–۱۲ | Setup + foundations + math |
| 2 | ۱۳–۲۸ | Three.js core |
| 3 | ۲۹–۴۰ | Three.js intermediate |
| 4 | ۴۱–۵۵ | glTF + Blender I |
| 5 | ۵۶–۶۹ | Blender II + Shaders I |
| 6 | ۷۰–۸۴ | Shaders II + R3F I |
| 7 | ۸۵–۱۰۰ | R3F II + Animation |
| 8 | ۱۰۱–۱۱۵ | Physics + WebGPU + Legacy |
| 9 | ۱۱۶–۱۳۱ | Design/UX + Performance + SEO/A11y |
| 10 | ۱۳۲–۱۵۰ | Applied domains + Deployment + Capstones |

**شما حالا می‌توانید:**
- Build award-level 3D websites
- Optimize for performance
- Ensure accessibility
- Deploy to production
- Debug and monitor

## دوره تمام شد 🎓

برای ادامه:
- Build portfolio projects
- Contribute to open source
- Stay updated with Three.js releases
- Experiment with new features (WebGPU, TSL)

## لینک‌ها

- جلسهٔ ۱۴۹ — capstone-webxr-game
- جلسهٔ ۱۵۰ — این جلسه (پایانی)
- README.md — فهرست کامل دوره
