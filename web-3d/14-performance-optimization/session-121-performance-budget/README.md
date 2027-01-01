# جلسهٔ ۱۲۱ — Performance Budget

## اهداف

- تعریف performance budget برای 3D web.
- اندازه‌گیری metrics (bundle, draw calls, FPS, memory).
- Enforce budget در CI.
- Auto-budget بر اساس device tier.

## پیش‌نیاز

جلسهٔ ۱۲۰ (loading-mobile-visual-system)

## مدت

۱ ساعت

## تئوری

### چرا Performance Budget؟

بدون budget، performance به‌تدریج خراب می‌شود:

- Bundle size رشد می‌کند.
- Draw calls افزایش می‌یابد.
- Load time طولانی می‌شود.
- Users روی mobile رها می‌کنند.

### Budget Metrics

| Category | Metric | Limit | Why |
|---|---|---|---|
| **Bundle** | JS size | 500KB | Parse/compile time |
| **Assets** | 3D models | 10MB | Download time |
| **Loading** | Time to interactive | 3s | User patience |
| **Rendering** | Draw calls | 100 | GPU bottleneck |
| **Rendering** | Triangles | 500K | Vertex processing |
| **Performance** | FPS | 60 | Smooth experience |
| **Memory** | GPU textures | 100MB | VRAM limit |
| **Network** | Requests | 20 | HTTP overhead |

### Budget Tiers

| Tier | Device | Draw Calls | FPS | Bundle |
|---|---|---|---|---|
| Low-end | Mobile قدیمی | 50 | 30 | 300KB |
| Mid-range | Desktop typical | 100 | 60 | 500KB |
| High-end | Desktop powerful | 200 | 60 | 800KB |

### Enforcement

```ts
// CI check
const result = enforceBudget(metrics);
if (!result.passed) {
  console.error(result.report);
  process.exit(1);
}
```

### Performance Score

```
score = 100 - (critical_violations * 20) - (warnings * 5)
```

## کد مهم

```ts
// Define budget
const budget = DEFAULT_BUDGET;

// Measure metrics
const metrics = {
  bundleSizeKB: 450,
  drawCalls: 85,
  fps: 60,
  // ...
};

// Check
const violations = checkBudget(metrics, budget);
if (violations.length > 0) {
  // Optimize or adjust budget
}
```

## اشتباهات رایج

- ❌ No budget → performance degrades over time.
- ❌ Budget too strict → can't ship features.
- ❌ Budget too loose → poor user experience.
- ❌ Not measuring → can't enforce.
- ❌ One-size-fits-all → mobile suffers.

## Design Notes

- Budget = contract between design و performance.
- Tiers = realistic targets per device.
- CI enforcement = prevent regressions.
- Score = quick health check.
- Iterate = adjust budget based on data.

## جمع‌بندی

- Budget = measurable limits.
- Metrics = what to measure.
- Tiers = device-appropriate targets.
- CI = enforce automatically.
- Score = track improvement.

## جلسهٔ بعد

جلسهٔ ۱۲۲ — Draw Calls & Instancing.

## لینک‌ها

- جلسهٔ ۱۲۰ — loading-mobile-visual-system
- جلسهٔ ۱۲۲ — draw-calls-instancing
- جلسهٔ ۱۱۵ — spline-nocode
