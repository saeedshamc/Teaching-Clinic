# جلسهٔ ۱۴۶ — Capstone: Immersive Scroll-Driven 3D Landing Page

## اهداف

- ترکیب همهٔ مفاهیم: scroll storytelling، performance، SEO، accessibility.
- یک landing page کامل با 3D experience.
- Validation و budget checking.
- Accessibility audit.

## پیش‌نیاز

همهٔ فازهای قبلی (۱–۱۰)

## مدت

۲ ساعت

## تئوری

### پروژهٔ نهایی — چه چیزی باید داشته باشد؟

یک landing page عالی 3D:

1. **Hero**: 3D background + compelling headline.
2. **Scroll sections**: camera animation با هر scroll.
3. **Features**: interactive demos.
4. **CTA**: clear call-to-action.
5. **Performance**: under budget, lazy loading.
6. **SEO**: semantic HTML, meta tags, structured data.
7. **Accessibility**: keyboard nav, reduced motion, alt text.
8. **Fallback**: static images برای no-WebGL.

### Section Structure

```ts
interface LandingSection {
  id: string;
  title: string;
  content: string;
  scrollTrigger: number; // 0-1
  camera: { position, target };
  animation: { type, duration };
}
```

### Validation Checklist

- [ ] Title و description
- [ ] حداقل ۳ sections
- [ ] Hero با headline
- [ ] SEO meta tags
- [ ] Performance budget
- [ ] Accessibility features
- [ ] Fallback content

## کد مهم

```ts
// Create page
const page = createLandingPage();

// Validate
const validation = validateLandingPage(page);

// Check performance
const perf = checkPerformanceBudget(page, actualSizes);

// Audit accessibility
const a11y = auditAccessibility(page);
```

## اشتباهات رایج

- ❌ Beautiful but slow → no users.
- ❌ Fast but ugly → no impact.
- ❌ No SEO → invisible.
- ❌ No accessibility → excludes users.
- ❌ No fallback → broken for some.

## Design Notes

- Balance = beauty + performance + accessibility.
- Story = scroll-driven narrative.
- Validate = catch issues early.
- Budget = enforce limits.
- Audit = measure quality.

## جمع‌بندی

- Landing page = hero + sections + CTA.
- Scroll = camera storytelling.
- Performance = budget enforcement.
- SEO = meta + structured data.
- Accessibility = inclusive design.
- Validation = quality assurance.

## جلسهٔ بعد

جلسهٔ ۱۴۷ — Capstone: Product Configurator.

## لینک‌ها

- جلسهٔ ۱۴۵ — cicd-monitoring
- جلسهٔ ۱۴۷ — capstone-product-configurator
- جلسهٔ ۱۴۶ — این جلسه
