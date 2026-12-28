# راه‌حل تمرین‌های جلسهٔ ۲۷

## ۱. Dispose on remove

```ts
function removeLast() {
  const obj = objects.pop();
  if (obj) {
    scene.remove(obj);
    disposeObject(obj);
    console.log("Geometries:", renderer.info.memory.geometries);
  }
}
```

## ۲. Shared geometry

```ts
const sharedGeo = new THREE.BoxGeometry();
const mesh1 = new THREE.Mesh(sharedGeo, mat1);
const mesh2 = new THREE.Mesh(sharedGeo, mat2);
// dispose sharedGeo only once
```

## ۳. Object pool

```ts
class ObjectPool {
  private pool: THREE.Mesh[] = [];
  private active = new Set<THREE.Mesh>();

  acquire(): THREE.Mesh {
    let obj = this.pool.pop();
    if (!obj) {
      obj = new THREE.Mesh(geo, mat);
    }
    this.active.add(obj);
    return obj;
  }

  release(obj: THREE.Mesh) {
    this.active.delete(obj);
    obj.visible = false;
    this.pool.push(obj);
  }
}
```

## ۴. Leak detection

```ts
let lastGeoCount = 0;
setInterval(() => {
  const g = renderer.info.memory.geometries;
  if (g > lastGeoCount + 5) {
    console.warn(`Possible leak: geometries grew from ${lastGeoCount} to ${g}`);
  }
  lastGeoCount = g;
}, 5000);
```

## ۵. Auto disposal

```ts
const registry = new Set<THREE.Object3D>();
function trackObject(obj) {
  registry.add(obj);
  return obj;
}
function cleanup() {
  registry.forEach(disposeObject);
  registry.clear();
}
```

## ۶. Texture atlas

```ts
// Atlas is one texture — dispose once
const atlas = new THREE.TextureLoader().load("atlas.png");
// All materials share this texture — dispose only once
```

## ۷. GPU memory profiler

```ts
function estimateMemory(obj: THREE.Object3D): number {
  let bytes = 0;
  obj.traverse(c => {
    if (c instanceof THREE.Mesh) {
      const pos = c.geometry.attributes.position;
      bytes += pos.count * pos.itemSize * 4; // Float32
      if (c.material.map) {
        bytes += c.material.map.image.width * c.material.map.image.height * 4;
      }
    }
  });
  return bytes;
}
```
