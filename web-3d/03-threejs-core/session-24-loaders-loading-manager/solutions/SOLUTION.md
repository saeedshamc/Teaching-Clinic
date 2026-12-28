# راه‌حل تمرین‌های جلسهٔ ۲۴

## ۱. Progress bar

```ts
loader.onProgress = (p) => {
  bar.style.width = `${p.percent}%`;
  label.textContent = `${Math.round(p.percent)}%`;
};
```

## ۲. Multiple models

```ts
const urls = ["model1.glb", "model2.glb", "model3.glb"];
const models = await Promise.all(urls.map(u => loader.loadModel(u)));
models.forEach((m, i) => { m.position.x = i * 3; scene.add(m); });
```

## ۳. Retry

```ts
async function loadWithRetry(url: string, retries = 3): Promise<THREE.Group> {
  for (let i = 0; i < retries; i++) {
    try { return await loader.loadModel(url); }
    catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));
    }
  }
  throw new Error("Failed");
}
```

## ۴. Lazy loading

```ts
button.addEventListener("click", async () => {
  const model = await loader.loadModel(url);
  scene.add(model);
});
```

## ۵. Asset manifest

```json
{ "models": ["a.glb", "b.glb"], "textures": ["c.png"] }
```

```ts
const manifest = await fetch("assets.json").then(r => r.json());
const loader = new AssetLoader();
for (const url of manifest.models) {
  const model = await loader.loadModel(`models/${url}`);
  scene.add(model);
}
```

## ۶. Priority loading

```ts
// Critical first
await loader.loadModel("hero.glb");
// Decorative later
requestIdleCallback(async () => {
  await loader.loadModel("background.glb");
});
```

## ۷. Streaming

```ts
// Use Range requests or split into chunks
// For glTF, Draco already compresses — streaming is complex
// Alternative: use Meshopt for progressive decode
```
