# جلسهٔ ۴۲ — Loading و Inspecting Models

## اهداف

- `GLTFLoader` برای load کردن مدل‌ها.
- Draco و Meshopt decoders.
- Model inspection — meshes، materials، animations.
- Loading progress و error handling.

## پیش‌نیاز

جلسهٔ ۴۱ (gltf-structure), جلسهٔ ۲۴ (loaders)

## مدت

۱٫۵ ساعت

## تئوری

### GLTFLoader

```ts
const loader = new GLTFLoader();
loader.load("model.glb", gltf => {
  scene.add(gltf.scene);
  // gltf.animations, gltf.cameras, gltf.scene
});
```

### Compression Decoders

| Decoder | Purpose | Setup |
|---|---|---|
| DRACOLoader | Geometry compression | `setDecoderPath()` |
| MeshoptDecoder | Geometry + texture compression | `setMeshoptDecoder()` |
| KTX2Loader | Basis texture compression | `setTranscoderPath()` |

### Model Inspection

```ts
model.traverse(obj => {
  if (obj instanceof THREE.Mesh) {
    console.log(obj.name, obj.geometry.attributes.position.count);
  }
});
```

### Bounding Box

```ts
const box = new THREE.Box3().setFromObject(model);
const size = box.getSize(new THREE.Vector3());
const center = box.getCenter(new THREE.Vector3());
```

## کد مهم

```ts
// Load with progress
const model = await loadModel("model.glb", progress => {
  console.log(`${Math.round(progress * 100)}%`);
});

// Normalize
normalizeModel(model, 1); // fit in unit box

// Animation
const mixer = new THREE.AnimationMixer(model.scene);
const clip = model.animations[0];
mixer.clipAction(clip).play();
```

## اشتباهات رایج

- ❌ فراموش Draco decoder برای compressed models.
- ❌ scale را assume نکنید — models vary wildly.
- ❌ animations را play بدون mixer.
- ❌ traverse بدون check type → errors on non-mesh objects.

## Design Notes

- همیشه model را inspect کنید — scale، orientation، pivot متفاوت.
- normalize برای consistent sizing.
- Draco برای large models — 90% size reduction.
- Meshopt برای better compression + faster decode.

## جمع‌بندی

- GLTFLoader + decoders برای loading.
- inspectModel برای understanding structure.
- normalize برای consistent placement.

## جلسهٔ بعد

جلسهٔ ۴۳ — Draco و Meshopt compression.

## لینک‌ها

- جلسهٔ ۴۳ — compression
- جلسهٔ ۲۴ — loaders
- جلسهٔ ۴۱ — gltf-structure
