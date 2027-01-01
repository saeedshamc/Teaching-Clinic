# راه‌حل تمرین‌های جلسهٔ ۹۳

## ۱. Basic tween

```ts
gsap.to(mesh.position, { x: 5, duration: 1, ease: 'power2.out' });
```

## ۲. Timeline

```ts
const tl = gsap.timeline();
tl.to(mesh.position, { x: 5, duration: 1 })
  .to(mesh.rotation, { y: Math.PI, duration: 0.5 }, '-=0.3');
```

## ۳. Labels

```ts
tl.addLabel('start', 0)
  .to(obj, { x: 5 }, 'start')
  .addLabel('end', '+=1')
  .to(obj, { y: 5 }, 'end');
```

## ۴. Easing

```ts
gsap.to(obj, { x: 100, ease: 'power2.inOut' });
gsap.to(obj, { x: 100, ease: 'back.out(1.7)' });
gsap.to(obj, { x: 100, ease: 'elastic.out(1, 0.3)' });
```

## ۵. ScrollTrigger

```ts
gsap.registerPlugin(ScrollTrigger);
gsap.to(mesh.rotation, {
  y: Math.PI * 2,
  scrollTrigger: { trigger: '.section', scrub: true },
});
```

## ۶. GSAP + R3F

```tsx
useEffect(() => {
  const tl = gsap.timeline({ repeat: -1 });
  tl.to(meshRef.current.position, { x: 2, duration: 1 });
  return () => tl.kill();
}, []);
```

## ۷. Choreography

```ts
const tl = gsap.timeline();
tl.from('.title', { y: -50, opacity: 0 })
  .from('.subtitle', { y: -30, opacity: 0 }, '-=0.5')
  .from('.cta', { scale: 0, opacity: 0, ease: 'back.out' }, '-=0.3')
  .to('.bg', { rotation: 360, duration: 10 }, '<');
```

## ۸. Performance

```ts
// Use will-change for animated properties
// Avoid layout thrashing
// Use transform/opacity only
// Profile with Chrome DevTools
```
