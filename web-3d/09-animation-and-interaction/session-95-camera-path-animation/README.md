# جلسهٔ ۹۵ — Camera Path Animation

## اهداف

- Camera paths با splines.
- Catmull-Rom interpolation.
- Look-at targets.
- Dolly zoom و camera shake.

## پیش‌نیاز

جلسهٔ ۹۴ (scroll-driven-3d), جلسهٔ ۹۳ (gsap-timelines), جلسهٔ ۶ (cameras-projections)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Camera Path؟

Camera path animation = سینمایی کردن 3D scene. به جای rotation ساده، camera در مسیر smooth حرکت می‌کند — مثل dolly shot در فیلم.

### Catmull-Rom Spline

```ts
// Catmull-Rom interpolation — smooth curve through keyframes
function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + 
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + 
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
```

### Keyframe Structure

```ts
interface CameraKeyframe {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  time: number; // 0..1
}

const cameraPath = [
  { position: [0, 2, 10], lookAt: [0, 0, 0], fov: 50, time: 0 },
  { position: [5, 3, 5], lookAt: [0, 1, 0], fov: 60, time: 0.3 },
  { position: [-5, 4, 5], lookAt: [0, 0, 0], fov: 45, time: 0.7 },
  { position: [0, 2, 10], lookAt: [0, 0, 0], fov: 50, time: 1 },
];
```

### Interpolation

```ts
function updateCamera(t: number) {
  // Find surrounding keyframes
  // Catmull-Rom interpolate position, lookAt, fov
  const cam = interpolateCamera(cameraPath, t);
  camera.position.set(...cam.position);
  camera.lookAt(...cam.lookAt);
  camera.fov = cam.fov;
  camera.updateProjectionMatrix();
}
```

### Look-At Matrix

```ts
function lookAtMatrix(eye: Vec3, target: Vec3, up: Vec3 = [0, 1, 0]) {
  const forward = normalize(subtract(target, eye));
  const right = normalize(cross(forward, up));
  const up2 = cross(right, forward);
  return { forward, right, up: up2 };
}
```

### Dolly Zoom (Hitchcock Effect)

```ts
// Keep subject size constant while moving camera
function dollyZoom(distance: number, fov: number, subjectDistance: number) {
  const constant = subjectDistance * Math.tan((fov * Math.PI / 180) / 2);
  const newFov = 2 * Math.atan(constant / distance) * (180 / Math.PI);
  return { distance, fov: newFov };
}
```

### Camera Shake

```ts
function cameraShake(base: Vec3, time: number, intensity: number, frequency: number): Vec3 {
  return [
    base[0] + Math.sin(time * frequency) * intensity,
    base[1] + Math.sin(time * frequency * 1.3 + 1) * intensity,
    base[2] + Math.sin(time * frequency * 1.7 + 2) * intensity,
  ];
}
```

### Orbit Camera

```ts
function orbitCamera(target: Vec3, radius: number, angle: number, height: number) {
  return {
    position: [
      target[0] + Math.cos(angle) * radius,
      target[1] + height,
      target[2] + Math.sin(angle) * radius,
    ],
    lookAt: target,
  };
}
```

## کد مهم

```tsx
// Complete camera path system
function CameraPath() {
  const camera = useThree((s) => s.camera);
  const pathRef = useRef(cameraPath);
  const tRef = useRef(0);

  useFrame((state, delta) => {
    tRef.current += delta * 0.1; // slow playback
    if (tRef.current > 1) tRef.current = 0;

    const cam = interpolateCamera(pathRef.current, easeCameraT(tRef.current));
    camera.position.set(...cam.position);
    camera.lookAt(...cam.lookAt);
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  });

  return null;
}
```

## اشتباهات رایج

- ❌ Not updating projection matrix after FOV change.
- ❌ Too few keyframes → robotic movement.
- ❌ Not using Catmull-Rom → linear, ugly.
- ❌ Ignoring lookAt → camera doesn't face subject.
- ❌ Too fast camera → motion sickness.

## Design Notes

- Catmull-Rom = smooth curves.
- Keyframes = control points.
- LookAt = always face subject.
- FOV = depth perception.
- Shake = realism.

## جمع‌بندی

- Camera path = spline animation.
- Catmull-Rom = smooth interpolation.
- LookAt = orientation.
- Dolly zoom = Hitchcock effect.
- Shake = handheld feel.

## جلسهٔ بعد

جلسهٔ ۹۶ — Springs & Physics Motion.

## لینک‌ها

- جلسهٔ ۹۴ — scroll-driven-3d
- جلسهٔ ۹۳ — gsap-timelines
- جلسهٔ ۶ — cameras-projections
- جلسهٔ ۹۱ — animation-mixer
