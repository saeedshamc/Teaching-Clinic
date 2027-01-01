# جلسهٔ ۱۴۲ — Applied Domains Review

## اهداف

- مرور ۱۰ domain اعمالی 3D.
- انتخاب framework مناسب.
- Performance و accessibility checklists.
- Feasibility analysis.
- Integration patterns.

## پیش‌نیاز

جلسهٔ ۱۴۱ (educational-scientific-viz)

## مدت

۱ ساعت

## تئوری

### ۱۰ Domain اعمالی

| Domain | Complexity | Key Tech |
|---|---|---|
| Product Configurator | Medium | Three.js, variants |
| Portfolio | Medium | Scroll-driven, GSAP |
| Data Viz | High | D3, instancing, LOD |
| Real Estate | Medium | Floor plans, WebXR |
| WebXR | High | WebXR API, controllers |
| Games | High | Game loop, physics |
| Maps/Terrain | High | Heightmaps, LOD |
| Generative Art | Medium | Noise, particles, audio |
| E-commerce | Medium | Cart, variants, AR |
| Education | Medium | Lessons, quizzes, progress |

### انتخاب Framework

```
Simple 3D → Three.js
React app → R3F + drei
Complex data → deck.gl
VR/AR → WebXR + Three.js
Games → Three.js + physics engine
```

### Performance Checklist

- Compress textures (KTX2)
- Draco/Meshopt geometry
- LOD for complex models
- Instancing
- Lazy loading
- On-demand rendering
- Adaptive quality
- renderer.info monitoring

### Accessibility Checklist

- Semantic HTML
- Text alternatives
- Keyboard navigation
- Reduced motion
- ARIA labels
- Contrast
- Focus management

## کد مهم

```ts
// Domain recommendation
const rec = recommendDomain({
  needsXR: true, targetAudience: 'consumer', ...
});

// Feasibility check
const check = feasibilityCheck(requirements);
if (!check.feasible) console.warn(check.warnings);
```

## اشتباهات رایج

- ❌ Choosing wrong domain → wrong approach.
- ❌ Ignoring performance → bad UX.
- ❌ No accessibility → excludes users.
- ❌ Over-engineering → slow development.
- ❌ No fallback → broken for some users.

## Design Notes

- Domain drives technology.
- Performance = user experience.
- Accessibility = inclusivity.
- Fallback = robustness.
- Iteration = improvement.

## جمع‌بندی

- ۱۰ domains = ۱۰ challenges.
- Framework = match domain.
- Performance = critical.
- Accessibility = essential.
- Review = validate choices.

## جلسهٔ بعد

فاز ۱۱ — Deployment (جلسات ۱۴۳–۱۴۵).

## لینک‌ها

- جلسهٔ ۱۴۱ — educational-scientific-viz
- جلسهٔ ۱۴۳ — production-builds
- جلسهٔ ۱۴۲ — این جلسه
