# جلسهٔ ۲۷ — Disposal و Memory Management

## اهداف

- `geometry.dispose()`، `material.dispose()` و `texture.dispose()` را بفهمید.
- Memory leaks در Three.js را تشخیص و رفع کنید.
- `ResourceTracker` برای batch disposal بسازید.
- `renderer.info.memory` را برای monitoring استفاده کنید.

## پیش‌نیاز

جلسهٔ ۲۵

## مدت

۱٫۵ ساعت

## تئوری

### GPU Memory Model

Three.js geometries، materials و textures را در GPU memory نگه می‌دارد. وقتی object حذف می‌شود، JS garbage collector آن را پاک می‌کند **ولی GPU buffers باقی می‌مانند** — باید manual dispose کنید.

### What Needs Disposal

| Resource | Method |
|---|---|
| BufferGeometry | `geometry.dispose()` |
| Material | `material.dispose()` |
| Texture | `texture.dispose()` |
| RenderTarget | `renderTarget.dispose()` |
| Skeleton | `skeleton.dispose()` |

### Common Leak Patterns

```ts
// ❌ Leak: create new geometry every frame
setInterval(() => {
  scene.add(new THREE.Mesh(new THREE.BoxGeometry(), mat));
}, 100); // geometries accumulate!

// ✅ Fix: reuse or dispose
const geo = new THREE.BoxGeometry(); // shared
// OR dispose when removing:
scene.remove(mesh);
mesh.geometry.dispose();
mesh.material.dispose();
```

### Material.dispose() vs Texture.dispose()

`material.dispose()` فقط shader program را آزاد می‌کند — textureها را نه. باید جداگانه dispose کنید.

## کد مهم

### ResourceTracker pattern

```ts
const tracker = new ResourceTracker();
const geo = tracker.trackGeometry(new THREE.BoxGeometry());
const mat = tracker.trackMaterial(new THREE.MeshStandardMaterial());

// Later:
tracker.disposeAll(); // everything at once
```

### disposeObject helper

```ts
function disposeObject(obj) {
  obj.traverse(child => {
    if (child.geometry) child.geometry.dispose();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach(m => {
      if (m.map) m.map.dispose();
      m.dispose();
    });
  });
}
```

## اشتباهات رایج

- ❌ فراموش texture.dispose() — material.dispose() کافی نیست.
- ❌ dispose shared geometry که جای دیگری استفاده می‌شود → crash.
- ❌ recreate geometry هر frame به‌جای reuse.
- ❌ ignoring renderer.info.memory growth.

## Design Notes

- Object pool برای frequently created/destroyed objects.
- Shared geometries/materials برای identical objects.
- Dispose در scene cleanup (route change در SPA).

## جمع‌بندی

- GPU memory ≠ JS memory — manual dispose لازم است.
- ResourceTracker برای batch cleanup.
- Monitor با `renderer.info.memory.geometries/textures`.

## جلسهٔ بعد

جلسهٔ ۲۸ — Mini Scene Project (مرور core concepts).

## لینک‌ها

- جلسهٔ ۲۵ — helpers (memory stats)
- جلسهٔ ۱۲۴ — geometry/texture memory deep dive (فاز ۹)
- جلسهٔ ۱۲۷ — memory leak hunting (فاز ۹)
