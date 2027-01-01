# جلسهٔ ۹۳ — GSAP Timelines

## اهداف

- GSAP برای animation sequencing.
- Timelines و labels.
- Easing functions.
- Integration با Three.js/R3F.

## پیش‌نیاز

جلسهٔ ۹۲ (morph-targets), جلسهٔ ۹۱ (animation-mixer), جلسهٔ ۱۲ (interpolation-easing)

## مدت

۱٫۵ ساعت

## تئوری

### چرا GSAP؟

GSAP (GreenSock Animation Platform) قدرتمندترین animation library برای web است — timelines، sequencing، و precise control.

### نصب

```bash
npm install gsap
```

### Basic Tween

```ts
import gsap from 'gsap';

// Animate object properties
gsap.to(mesh.position, {
  x: 5,
  y: 2,
  duration: 1,
  ease: 'power2.out',
});

// Animate with delay
gsap.to(mesh.rotation, {
  y: Math.PI * 2,
  duration: 2,
  delay: 0.5,
  ease: 'elastic.out(1, 0.3)',
});
```

### Timelines

```ts
const tl = gsap.timeline();

tl.to(mesh.position, { x: 5, duration: 1 })
  .to(mesh.rotation, { y: Math.PI, duration: 0.5 }, '-=0.3') // overlap
  .to(mesh.scale, { x: 2, y: 2, z: 2, duration: 0.5 }, '<') // parallel
  .call(() => console.log('done'));
```

### Labels و Positioning

```ts
const tl = gsap.timeline();

tl.addLabel('intro', 0)
  .to(camera.position, { x: 0, y: 5, z: 10, duration: 1 }, 'intro')
  .addLabel('action', '+=0.5') // 0.5s after intro
  .to(mesh.rotation, { y: Math.PI * 2, duration: 2 }, 'action')
  .addLabel('outro', '+=1')
  .to(mesh.scale, { x: 0, duration: 0.5 }, 'outro');
```

### Easing Functions

```ts
// Built-in eases
gsap.to(obj, { x: 100, ease: 'power1.out' });
gsap.to(obj, { x: 100, ease: 'power2.inOut' });
gsap.to(obj, { x: 100, ease: 'back.out(1.7)' });
gsap.to(obj, { x: 100, ease: 'elastic.out(1, 0.3)' });
gsap.to(obj, { x: 100, ease: 'bounce.out' });

// Custom ease
gsap.to(obj, {
  x: 100,
  ease: (t) => t * t * (3 - 2 * t), // smoothstep
});
```

### GSAP + Three.js

```tsx
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';

function AnimatedMesh() {
  const meshRef = useRef<Mesh>(null);

  useEffect(() => {
    if (!meshRef.current) return;
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(meshRef.current.position, { x: 2, duration: 1, ease: 'power2.inOut' })
      .to(meshRef.current.position, { x: -2, duration: 1, ease: 'power2.inOut' });
    return () => tl.kill();
  }, []);

  return <mesh ref={meshRef}><boxGeometry /><meshStandardMaterial /></mesh>;
}
```

### GSAP + ScrollTrigger

```ts
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Scroll-driven animation
gsap.to(mesh.rotation, {
  y: Math.PI * 2,
  scrollTrigger: {
    trigger: '.section',
    start: 'top center',
    end: 'bottom center',
    scrub: true, // link to scroll
  },
});
```

## کد مهم

```tsx
// Complete GSAP timeline for scene intro
function SceneIntro() {
  const groupRef = useRef<Group>(null);

  useEffect(() => {
    if (!groupRef.current) return;
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.from(groupRef.current.children[0].position, { y: -5, opacity: 0, duration: 1 })
      .from(groupRef.current.children[1].position, { y: -5, opacity: 0, duration: 1 }, '-=0.5')
      .from(groupRef.current.children[2].position, { y: -5, opacity: 0, duration: 1 }, '-=0.5')
      .to(groupRef.current.rotation, { y: Math.PI * 0.1, duration: 2 }, '+=0.5');

    return () => tl.kill();
  }, []);

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}><boxGeometry /><meshStandardMaterial /></mesh>
      <mesh position={[2, 0, 0]}><sphereGeometry /><meshStandardMaterial /></mesh>
      <mesh position={[-2, 0, 0]}><cylinderGeometry /><meshStandardMaterial /></mesh>
    </group>
  );
}
```

## اشتباهات رایج

- ❌ Not killing timelines on unmount → memory leak.
- ❌ Overlapping tweens without proper positioning → unexpected results.
- ❌ Not using `immediateRender: false` for from() → flicker.
- ❌ Too many simultaneous tweens → performance.
- ❌ Forgetting ScrollTrigger registration → scroll animations fail.

## Design Notes

- Timeline = choreography.
- Labels = markers for positioning.
- Positioning = precise timing.
- Eases = motion feel.
- ScrollTrigger = scroll-driven.

## جمع‌بندی

- GSAP = animation sequencing.
- Timeline = ordered tweens.
- Labels = position markers.
- Eases = motion design.
- ScrollTrigger = scroll-driven.

## جلسهٔ بعد

جلسهٔ ۹۴ — Scroll-Driven 3D.

## لینک‌ها

- جلسهٔ ۹۲ — morph-targets
- جلسهٔ ۹۱ — animation-mixer
- جلسهٔ ۱۲ — interpolation-easing
- جلسهٔ ۴۰ — advanced-cameras-scroll
