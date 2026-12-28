# جلسهٔ ۲۴ — Loaders و LoadingManager

## اهداف

- `GLTFLoader` برای glTF/GLB models به‌کار ببرید.
- `LoadingManager` برای progress tracking استفاده کنید.
- DRACO و KTX2 decoders را تنظیم کنید.
- Error handling و fallback برای failed loads پیاده کنید.

## پیش‌نیاز

جلسهٔ ۹ (async loading)، جلسهٔ ۲۳

## مدت

۱٫۵ ساعت

## تئوری

### LoadingManager

```ts
const manager = new THREE.LoadingManager();
manager.onProgress = (url, loaded, total) => {
  console.log(`${loaded}/${total}`);
};
manager.onLoad = () => console.log("All loaded!");
manager.onError = (url) => console.error("Failed:", url);
```

همهٔ loaders که به این manager متصل باشند، progress را share می‌کنند.

### GLTFLoader Setup

```ts
const loader = new GLTFLoader(manager);

// Optional: Draco compression
const dracoLoader = new DRACOLoader(manager);
dracoLoader.setDecoderPath("https://...");
loader.setDRACOLoader(dracoLoader);

// Optional: KTX2 textures
const ktx2Loader = new KTX2Loader(manager);
ktx2Loader.detectSupport(renderer);
loader.setKTX2Loader(ktx2Loader);
```

### Loading Patterns

| Pattern | Code | Use case |
|---|---|---|
| Sequential | `await load1(); await load2()` | dependencies |
| Parallel | `Promise.all([...])` | independent assets |
| With progress | `manager.onProgress` | UI loading bar |

## کد مهم

```ts
// Load model
const gltf = await loader.loadAsync(url);
scene.add(gltf.scene);

// Load with animations
const { scene: model, animations } = await loader.loadModelWithAnimations(url);
const mixer = new THREE.AnimationMixer(model);
mixer.clipAction(animations[0]).play();
```

## اشتباهات رایج

- ❌ فراموش `loader.dispose()` → memory leak.
- ❌ استفاده از URL بدون CORS headers → load fails.
- ❌ ignoring `onError` → silent failures.
- ❌ loading همه‌چیز در initial page load → slow first paint.

## Design Notes

- Progress bar برای >1s loading — زیر آن skip کنید.
- Skeleton/placeholder برای instant feedback.
- Draco/KTX2 برای production — ۳-۱۰x smaller files.

## جمع‌بندی

- LoadingManager = central progress tracking.
- GLTFLoader + Draco/KTX2 = production-ready.
- Error handling + fallback برای robustness.

## جلسهٔ بعد

جلسهٔ ۲۵ — Helpers و Debugging Tools.

## لینک‌ها

- جلسهٔ ۹ — ES modules و async loading
- جلسهٔ ۴۱ — glTF structure (deep dive)
- جلسهٔ ۴۳ — Draco compression
