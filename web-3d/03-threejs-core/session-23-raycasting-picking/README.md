# جلسهٔ ۲۳ — Raycasting و Picking

## اهداف

- `THREE.Raycaster` را برای mouse picking به‌کار ببرید.
- NDC coordinates را از mouse event محاسبه کنید.
- Hover highlight و click select پیاده کنید.
- Raycasting برای ground plane و object detection.

## پیش‌نیاز

جلسهٔ ۱۸، ۲۲

## مدت

۱٫۵ ساعت

## تئوری

### Raycasting Pipeline

```
Mouse event → NDC (-1 to 1) → Raycaster.setFromCamera → Ray → Intersect objects
```

### NDC Coordinates

```
Top-left: (-1, +1)
Center:   (0, 0)
Bottom-right: (+1, -1)
```

### Intersection Object

```ts
{
  distance: number,      // فاصله از camera
  point: Vector3,        // نقطهٔ برخورد در world space
  face: Face,            // کدام face
  object: Object3D,      // چه objectی
  uv: Vector2,           // UV coordinate در آن نقطه
}
```

### Raycasting vs Bounding Sphere

برای performance، ابتدا bounding sphere check کنید:

```ts
raycaster.params.Points.threshold = 0.1;
// یا از object.boundingSphere برای early reject
```

## کد مهم

```ts
const raycaster = new THREE.Raycaster();
raycaster.setFromCamera(mouse, camera);
const hits = raycaster.intersectObjects(objects, true); // true = recursive
const hit = hits[0]; // nearest
```

### Hover highlight

```ts
onHover(obj) {
  obj.material.emissive.setHex(0x333333); // subtle glow
}
```

## اشتباهات رایج

- ❌ فراموش recursive=true → فقط parent group پیدا می‌شود نه mesh.
- ❌ استفاده از screen pixels به‌جای NDC → ray اشتباه.
- ❌ raycast هر frame بدون نیاز → performance waste.
- ❌ فراموش dispose raycaster (معمولاً لازم نیست — stateless).

## Design Notes

- Hover cursor:pointer = affordance.
- Selected object با emissive متمایز — نه color change (حفظ material).
- Ray debug line برای troubleshooting.

## جمع‌بندی

- NDC conversion → raycaster → intersectObjects.
- Recursive=true برای nested hierarchies.
- Hover + click = standard interaction pattern.

## جلسهٔ بعد

جلسهٔ ۲۴ — Loaders و LoadingManager.

## لینک‌ها

- جلسهٔ ۲۴ — loaders (glTF loading)
- جلسهٔ ۹۷ — pointer/touch interaction (فاز ۹)
- جلسهٔ ۲۳ — raycasting در shaderها (SDF picking)
