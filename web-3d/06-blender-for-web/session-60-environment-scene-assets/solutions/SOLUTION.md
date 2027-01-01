# راه‌حل تمرین‌های جلسهٔ ۶۰

## ۱. Scene spec

```ts
const result = checkSceneSpec({
  polygons: 50000, drawCalls: 40, fileSizeMB: 3,
  hasLighting: true, hasHDRI: false,
}, "indoor");
```

## ۲. Studio lighting

```ts
const key = new SpotLight(0xffffff, 3);
key.position.set(0, 5, 5);
key.angle = Math.PI / 6;
const fill = new SpotLight(0xffffff, 1);
fill.position.set(-5, 3, 0);
const rim = new SpotLight(0xffffff, 2);
rim.position.set(0, 3, -5);
```

## ۳. HDRI

```ts
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
const loader = new RGBELoader();
loader.load('studio.hdr', (texture) => {
  texture.mapping = EquirectangularReflectionMapping;
  scene.environment = texture;
});
```

## ۴. Optimize

```ts
// LOD
const lod = new LOD();
lod.addLevel(highPoly, 0);
lod.addLevel(lowPoly, 50);
// Merge static
const merged = mergeGeometries(staticMeshes.map(m => m.geometry));
// Compress
// Use KTX2 textures, Draco geometry
```

## ۵. Day/night

```ts
// Animate sun position
const sun = new DirectionalLight(0xffffff, 1);
function animate(t) {
  const angle = t * 0.1;
  sun.position.set(Math.cos(angle) * 10, Math.sin(angle) * 10, 5);
  sun.intensity = Math.max(0, Math.sin(angle));
}
```

## ۶. Fog

```ts
scene.fog = new FogExp2(0x87ceeb, 0.01);
// Or for weather
scene.fog = new Fog(0xcccccc, 10, 50);
```

## ۷. Procedural sky

```glsl
// Fragment shader
vec3 skyColor = mix(
  vec3(0.5, 0.7, 1.0),  // horizon
  vec3(0.2, 0.4, 0.8),  // zenith
  normalize(vWorldPos).y
);
```

## ۸. Weather

```ts
// Rain particles
const rainGeometry = new BufferGeometry();
// Create 1000 particles
// Animate falling
```
