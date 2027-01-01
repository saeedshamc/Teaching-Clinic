# راه‌حل تمرین‌های جلسهٔ ۹۴

## ۱. Scroll progress

```ts
const progress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
```

## ۲. scrollMap

```ts
function scrollMap(p: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  const t = Math.max(0, Math.min(1, (p - inMin) / (inMax - inMin)));
  return outMin + (outMax - outMin) * t;
}
```

## ۳. Camera path

```ts
const keyframes = [
  { scroll: 0, pos: [0, 2, 10] },
  { scroll: 1, pos: [5, 3, 5] },
];
// Interpolate between keyframes
```

## ۴. Scene transitions

```ts
const scenes = [
  { start: 0, end: 0.3 },
  { start: 0.3, end: 0.7 },
  { start: 0.7, end: 1 },
];
```

## ۵. Scroll smoother

```ts
class ScrollSmoother {
  current = 0; target = 0;
  update(dt: number) {
    this.current += (this.target - this.current) * dt * 5;
    return this.current;
  }
}
```

## ۶. ScrollTrigger

```ts
gsap.timeline({
  scrollTrigger: { trigger: '.scene', pin: true, scrub: 1, end: '+=300%' }
}).to(camera.position, { x: 5, duration: 1 });
```

## ۷. Storytelling

```ts
// Multiple scenes with transitions
// Camera moves between keyframes
// Objects animate in/out
// Text overlays sync with scroll
```

## ۸. Optimization

```ts
// Throttle scroll listener
// Use requestAnimationFrame
// Minimize DOM reads
// Use refs for updates
```
