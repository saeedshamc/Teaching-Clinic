# راه‌حل تمرین‌های جلسهٔ ۲۳

## ۱. Hover tooltip

```ts
setupHoverHighlight(camera, el, pickables, (obj) => {
  tooltip.textContent = obj?.name ?? "";
  tooltip.style.display = obj ? "block" : "none";
});
```

## ۲. Multi-select

```ts
const selected = new Set<THREE.Object3D>();
el.addEventListener("click", e => {
  const hit = pickObject(camera, e, el, pickables);
  if (hit) {
    if (e.ctrlKey) {
      selected.has(hit.object) ? selected.delete(hit.object) : selected.add(hit.object);
    } else {
      selected.clear(); selected.add(hit.object);
    }
    updateSelection();
  }
});
```

## ۳. Drag and drop

```ts
let dragging = false;
let dragPlane = new THREE.Plane();
let dragOffset = new THREE.Vector3();

onPointerDown(e) {
  const hit = pickObject(camera, e, el, [mesh]);
  if (hit) {
    dragging = true;
    dragPlane.setFromNormalAndCoplanarPoint(
      camera.getWorldDirection(new THREE.Vector3()).negate(),
      hit.point
    );
    dragOffset.copy(hit.point).sub(mesh.position);
  }
}
onPointerMove(e) {
  if (dragging) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(getNDC(e, el), camera);
    const pt = new THREE.Vector3();
    ray.ray.intersectPlane(dragPlane, pt);
    mesh.position.copy(pt).sub(dragOffset);
  }
}
```

## ۴. Ground click

```ts
setupClickSelect(camera, el, [ground], (hit) => {
  if (hit) {
    marker.position.copy(hit.point);
    marker.visible = true;
  }
});
```

## ۵. Sprite picking

```ts
raycaster.params.Sprite = { threshold: 0.5 };
```

## ۶. Filtering

```ts
const pickable = objects.filter(o => o.userData.pickable);
raycaster.intersectObjects(pickable, true);
```

## ۷. GPU raycasting

```glsl
// In compute shader:
// For each ray, intersect with BVH or uniform grid
// Store closest hit distance + object ID
```
