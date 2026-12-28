# جلسهٔ ۲۸ — Mini Scene Project: مرور Core Concepts

## اهداف

این پروژهٔ mini همهٔ مفاهیم فاز ۲ را با هم ترکیب می‌کند:

- Scene setup با fog و background
- Three-point lighting با shadows
- Procedural geometry (TorusKnot)
- Particle system با BufferGeometry
- OrbitControls با damping
- Resize handling و pixel ratio
- Animation loop با delta time
- Group hierarchy برای complex objects

## پیش‌نیاز

همهٔ جلسات ۱۳–۲۷

## مدت

۲ ساعت

## پروژه: "Digital Sculpture"

یک art installation شامل:
- **Core:** TorusKnot با metalness بالا و emissive
- **Rings:** ۳ torus که با سرعت‌های مختلف می‌چرخند
- **Pedestal:** استوانه با material متفاوت
- **Particles:** ۲۰۰ point که drift می‌کنند
- **Lighting:** warm key + cool rim
- **Controls:** OrbitControls با damping
- **Camera:** subtle bob animation

## چه چیزی تست می‌شود

- Scene graph hierarchy (sculpture → core + rings)
- BufferGeometry برای particles
- Shadow configuration
- Color management (ACESFilmic)
- Resize handling

## اجرا

```bash
cd web-3d
npx vitest run 03-threejs-core/session-28-mini-scene-project/src/mini-scene.test.ts
```

یا به‌صورت Vite project:

```bash
npm install
npm run dev
```

## Design Notes

- Fog برای depth — objects دور محو می‌شوند.
- Warm key + cool rim = cinematic contrast.
- TorusKnot = interesting silhouette که با rotation زنده می‌ماند.
- Particles برای atmosphere — نه distraction.

## جمع‌بندی فاز ۲

این فاز core Three.js را پوشش داد:
- Scene/Camera/Renderer setup
- Animation loop و clock
- Geometries و BufferGeometry
- Materials (Basic تا Physical)
- Scene graph و hierarchy
- Transformations (local vs world)
- Lighting و shadows
- Textures و UV
- Color management
- Controls و interaction
- Raycasting و picking
- Loaders و progress
- Helpers و debugging
- Responsive design
- Memory management

**آماده برای فاز ۳ — Three.js Intermediate (PBR، post-processing، instancing، LOD)**

## لینک‌ها

- فاز ۳ — Three.js Intermediate
- جلسهٔ ۱۳ — scene setup (پایه)
- جلسهٔ ۲۷ — memory management
