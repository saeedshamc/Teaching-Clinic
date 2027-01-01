# دموی ۱۲ — Morph Targets + Skeletal Animation

دموی واقعی از جلسات ۹۱ (animation-mixer) و ۹۲ (morph-targets).

## اجرا

```bash
cd web-3d/demos/morph-animation
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

**سمت چپ — Morph targets:**
- `IcosahedronGeometry` با ۲ morph attribute (spikes، wave)
- `morphTargetInfluences` با easing transition بین حالت‌ها
- base shape = sphere (همهٔ influenceها صفر)

**سمت راست — Bone rig:**
- زنجیرهٔ `Group` به‌عنوان bone: shoulder → elbow → wrist → hand
- `CapsuleGeometry` با pivot در joint (translate)
- **`AnimationMixer` + `AnimationClip`** با `VectorKeyframeTrack` روی `rotation[z]` و `position[y]`
- play/stop واقعی از mixer — نه ترفند `sin(time)`

**Principles:** هر دو سیستم بدون skinning — mixer روی Object3Dها کار می‌کند.
