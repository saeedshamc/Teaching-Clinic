# راه‌حل تمرین‌های جلسهٔ ۱۳۳

## ۱. Camera interpolation

```ts
const sections = [
  { cameraPosition: {x:0,y:0,z:10}, cameraTarget: {x:0,y:0,z:0}, ... },
  { cameraPosition: {x:10,y:0,z:0}, cameraTarget: {x:5,y:0,z:0}, ... },
];
interpolateCamera(sections, 0.5).position.x === 5; // halfway
```

## ۲. Active section

```ts
// 4 sections → each covers 0.25 of progress
activeSection(sections, 0.5)?.id === 'work' or 'about' (index 2)
```

## ۳. Hero HTML

```ts
generateHeroHTML({
  headline: 'Dev', subtitle: 'Portfolio', ctaText: 'Work', ctaUrl: '#work',
  backgroundColor: '#000'
});
// شامل <canvas id="hero-canvas">
```

## ۴. Project filtering

```ts
const projects = [
  { tags: ['webgl', 'threejs'] },
  { tags: ['react'] },
  { tags: ['webgl', 'performance'] },
];
filterProjects(projects, 'webgl') // → 2 projects
```

## ۵. Scroll storytelling

```ts
const sections = Array.from({length: 5}, (_, i) => ({
  cameraPosition: { x: i * 5, y: 0, z: 10 },
  cameraTarget: { x: i * 2, y: 0, z: 0 },
}));
// interpolateCamera handles smooth transitions
```

## ۶. Project sorting

```ts
sortProjects(projects, 'year')[0].year === max year
sortProjects(projects, 'title')[0].title === alphabetically first
```

## ۷. Full portfolio page

```html
<section class="hero">...</section>
<section id="work">...project cards...</section>
<section id="about">...</section>
<section id="contact">...</section>
```

## ۸. Performance budget

```ts
function estimatePageWeight(assets: {size: number}[]): number {
  return assets.reduce((s, a) => s + a.size, 0);
}
// Hero model < 500KB, images lazy, total < 2MB
```
