# جلسهٔ ۱۳۳ — 3D Portfolio & Landing Pages

## اهداف

- Scroll-driven storytelling با camera animation.
- Hero sections با 3D background.
- Project showcase و filtering.
- Case study layouts.

## پیش‌نیاز

جلسهٔ ۱۳۲ (product-configurator)

## مدت

۱ ساعت

## تئوری

### چرا 3D Portfolio؟

برای creative developer، 3D portfolio = خودِ مهارت را نشان می‌دهد. نه فقط عکس — تجربهٔ تعاملی.

### Scroll-Driven Storytelling

```ts
// هر section یک camera position دارد
const sections = [
  { id: 'intro', cameraPosition: { x: 0, y: 0, z: 10 } },
  { id: 'work', cameraPosition: { x: 5, y: 2, z: 5 } },
  { id: 'about', cameraPosition: { x: -5, y: 1, z: 8 } },
];

// progress = scrollY / (pageHeight - viewportHeight)
const cam = interpolateCamera(sections, progress);
camera.position.lerp(cam.position, 0.1);
camera.lookAt(cam.target);
```

### Hero Section

```html
<section class="hero">
  <h1>Creative Developer</h1>
  <p>Building immersive web experiences</p>
  <canvas id="hero-canvas"></canvas>
</section>
```

Canvas به عنوان background — content در HTML برای SEO.

### Project Showcase

```ts
const projects = [
  { title: '3D Store', tags: ['ecommerce', 'threejs'], year: 2024 },
  { title: 'Data Viz', tags: ['d3', 'webgl'], year: 2023 },
];

// Filter by tag
const filtered = filterProjects(projects, 'threejs');
```

### Performance Considerations

- Hero canvas = LCP element → باید سریع load شود.
- Project images = lazy load.
- 3D models = progressive load.
- Scroll handler = throttle.

## کد مهم

```ts
// Camera interpolation
const cam = interpolateCamera(sections, scrollProgress);

// Active section برای UI updates
const active = activeSection(sections, scrollProgress);

// Project filtering
const filtered = filterProjects(projects, selectedTag);
```

## اشتباهات رایج

- ❌ Canvas به عنوان LCP → slow.
- ❌ Scroll handler بدون throttle → jank.
- ❌ No fallback برای no-WebGL.
- ❌ Heavy models در hero → slow load.
- ❌ No text alternative برای canvas.

## Design Notes

- Story > decoration.
- Performance > flashiness.
- HTML content > canvas-only.
- Progressive enhancement.
- Mobile = simpler experience.

## جمع‌بندی

- Scroll → camera path.
- Hero = canvas + HTML overlay.
- Projects = filterable cards.
- Performance = critical for portfolio.
- SEO = HTML content essential.

## جلسهٔ بعد

جلسهٔ ۱۳۴ — 3D Data Visualization.

## لینک‌ها

- جلسهٔ ۱۳۲ — product-configurator
- جلسهٔ ۱۳۴ — 3d-data-viz
- جلسهٔ ۱۳۳ — این جلسه
