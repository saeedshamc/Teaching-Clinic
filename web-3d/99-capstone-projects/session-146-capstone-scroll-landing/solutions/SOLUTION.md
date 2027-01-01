# راه‌حل تمرین‌های جلسهٔ ۱۴۶

## ۱. Page creation

```ts
const page = createLandingPage();
page.sections.length >= 3; // hero, features, demo, cta
page.hero.headline === 'Experience the Future';
```

## ۲. Validation

```ts
const page = createLandingPage();
validateLandingPage(page).valid === true;
validateLandingPage(page).issues.length === 0;
```

## ۳. Performance budget

```ts
checkPerformanceBudget(page, { js: 400, css: 40, total: 1800 }).passed === true;
checkPerformanceBudget(page, { js: 600, css: 60, total: 2500 }).passed === false;
```

## ۴. Accessibility audit

```ts
const page = createLandingPage();
auditAccessibility(page).score >= 90;
page.accessibility.reducedMotion = false;
auditAccessibility(page).score < 100;
```

## ۵. Custom sections

```ts
const page = createLandingPage();
page.sections.push({
  id: 'custom',
  title: 'Custom',
  content: '...',
  scrollTrigger: 0.6,
  camera: { position: {x:10,y:5,z:10}, target: {x:5,y:0,z:0} },
  animation: { type: 'rotate', duration: 1500 },
});
```

## ۶. SEO optimization

```ts
page.seo = {
  metaTitle: 'Best 3D Experience',
  metaDescription: 'Interactive 3D web experience',
  ogImage: '/og.jpg',
  structuredData: { '@type': 'WebPage', name: '...' },
};
```

## ۷. Full implementation

```html
<!-- index.html -->
<main>
  <section class="hero">
    <h1>Experience the Future</h1>
    <canvas id="scene"></canvas>
  </section>
  <section id="features">...</section>
  <section id="demo">...</section>
  <section id="cta">...</section>
</main>

<script>
// Scroll handler
window.addEventListener('scroll', () => {
  const progress = scrollY / (document.body.scrollHeight - innerHeight);
  updateCamera(progress);
});
</script>
```

## ۸. Performance optimization

```ts
function optimizeLandingPage() {
  // Lazy load sections below fold
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) loadSection(e.target.id);
    });
  });
  document.querySelectorAll('section').forEach(s => observer.observe(s));
}
```
