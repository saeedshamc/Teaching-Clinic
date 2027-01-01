# جلسهٔ ۹۴ — Scroll-Driven 3D

## اهداف

- Scroll-triggered 3D animations.
- Camera path animation با scroll.
- Scene transitions.
- Scroll velocity و smoothing.

## پیش‌نیاز

جلسهٔ ۹۳ (gsap-timelines), جلسهٔ ۴۰ (advanced-cameras-scroll), جلسهٔ ۸۴ (r3f-performance-patterns)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Scroll-Driven؟

Scroll-driven 3D storytelling یکی از محبوب‌ترین الگوهای web است — کاربر با scroll، صحنه را کنترل می‌کند. مثل یک film که با scroll پیش می‌رود.

### Scroll Progress

```ts
function getScrollProgress() {
  const scrollY = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  return scrollY / scrollHeight; // 0..1
}
```

### Mapping Scroll به Animation

```ts
// Map scroll progress to rotation
const progress = getScrollProgress();
mesh.rotation.y = progress * Math.PI * 2;

// Map scroll progress to position
mesh.position.x = scrollMap(progress, 0, 0.5, -5, 5);
mesh.position.x = scrollMap(progress, 0.5, 1, 5, -5); // reverse
```

### Camera Path با Scroll

```ts
const cameraKeyframes = [
  { scroll: 0, position: [0, 2, 10], lookAt: [0, 0, 0] },
  { scroll: 0.3, position: [5, 3, 5], lookAt: [0, 0, 0] },
  { scroll: 0.6, position: [-5, 4, 5], lookAt: [0, 1, 0] },
  { scroll: 1, position: [0, 2, 10], lookAt: [0, 0, 0] },
];

function updateCamera(scroll: number) {
  // Find surrounding keyframes
  // Interpolate position and lookAt
  const cam = interpolateCameraPath(cameraKeyframes, scroll);
  camera.position.set(...cam.position);
  camera.lookAt(...cam.lookAt);
}
```

### Scene Transitions

```ts
const scenes = [
  { name: 'intro', startScroll: 0, endScroll: 0.3 },
  { name: 'product', startScroll: 0.3, endScroll: 0.7 },
  { name: 'cta', startScroll: 0.7, endScroll: 1 },
];

function getCurrentScene(scroll: number) {
  for (const scene of scenes) {
    if (scroll >= scene.startScroll && scroll <= scene.endScroll) {
      return scene;
    }
  }
  return scenes[0];
}
```

### GSAP ScrollTrigger

```ts
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Pin section and animate camera
gsap.timeline({
  scrollTrigger: {
    trigger: '.scene-container',
    start: 'top top',
    end: '+=300%', // 3 viewport heights
    pin: true,
    scrub: 1,
  },
})
.to(camera.position, { x: 5, y: 3, z: 5, duration: 1 })
.to(mesh.rotation, { y: Math.PI * 2, duration: 1 }, '<');
```

### Smoothing

```ts
// Smooth scroll for butter-smooth animation
class ScrollSmoother {
  private current = 0;
  private target = 0;

  setTarget(v: number) { this.target = v; }
  update(dt: number) {
    this.current += (this.target - this.current) * dt * 5;
    return this.current;
  }
}

// Use in render loop
useFrame((_, delta) => {
  const smoothed = smoother.update(delta);
  mesh.rotation.y = smoothed * Math.PI * 2;
});
```

## کد مهم

```tsx
// Complete scroll-driven scene
function ScrollScene() {
  const meshRef = useRef<Mesh>(null);
  const cameraRef = useRef<Camera>(null);
  const scrollRef = useRef(createScrollState());
  const smoother = useRef(new ScrollSmoother());

  useEffect(() => {
    const onScroll = () => {
      const state = scrollRef.current;
      updateScrollState(state, window.scrollY, document.documentElement.scrollHeight, window.innerHeight);
      smoother.current.setTarget(state.progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((_, delta) => {
    const smoothed = smoother.current.update(delta);
    
    // Camera path
    const cam = interpolateCameraPath(CAMERA_PATH, smoothed);
    if (cameraRef.current) {
      cameraRef.current.position.set(...cam.position);
      cameraRef.current.lookAt(...cam.lookAt);
    }
    
    // Object animation
    if (meshRef.current) {
      meshRef.current.rotation.y = smoothed * Math.PI * 2;
      meshRef.current.position.y = Math.sin(smoothed * Math.PI) * 2;
    }
  });

  return (
    <>
      <perspectiveCamera ref={cameraRef} />
      <mesh ref={meshRef}><boxGeometry /><meshStandardMaterial /></mesh>
    </>
  );
}
```

## اشتباهات رایج

- ❌ Not smoothing scroll → jittery animation.
- ❌ Not using refs → re-renders.
- ❌ Too much scroll height → user fatigue.
- ❌ Not handling mobile → broken experience.
- ❌ Ignoring prefers-reduced-motion → accessibility.

## Design Notes

- Scroll = timeline.
- Smoothing = butter-smooth.
- Camera path = cinematic.
- Scene transitions = storytelling.
- Mobile = touch-friendly.

## جمع‌بندی

- Scroll progress = 0..1.
- scrollMap = interpolate values.
- Camera path = keyframe interpolation.
- Scene transitions = scroll ranges.
- Smoothing = lerp toward target.

## جلسهٔ بعد

جلسهٔ ۹۵ — Camera Path Animation.

## لینک‌ها

- جلسهٔ ۹۳ — gsap-timelines
- جلسهٔ ۴۰ — advanced-cameras-scroll
- جلسهٔ ۸۴ — r3f-performance-patterns
- جلسهٔ ۹۱ — animation-mixer
