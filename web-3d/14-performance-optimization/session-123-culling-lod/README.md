# جلسهٔ ۱۲۳ — Culling & LOD

## اهداف

- Frustum culling (چه چیزی در کادر دوربین است).
- Occlusion culling (چه چیزی پشت دیوار است).
- LOD — Level of Detail بر اساس فاصله.
- Hysteresis برای جلوگیری از flicker.

## پیش‌نیاز

جلسهٔ ۱۲۲ (draw-calls-instancing)

## مدت

۱ ساعت

## تئوری

### Frustum Culling

چهار وجهی دید دوربین (near/far + چهار طرف) را به ۶ صفحه (plane) تبدیل می‌کنیم. هر sphere را با صفحات تست می‌کنیم — اگر کاملاً بیرون باشد، رندر نمی‌شود.

**هزینه**: ~۱µs per object — خیلی ارزان در برابر draw call (~۱۰µs).

### Occlusion Culling

سخت‌تر: آیا object پشت object دیگر است؟ روش‌های:
- **GPU occlusion queries**: رندر کن و بپرس «pixel نوشتی؟» — دقیق ولی overhead.
- **CPU raycast**: segment camera→object را با occluderها تست کن — تقریب ولی سریع.
- **Portal/cell**: برای indoor — کدام room قابل دید است.

### LOD — Level of Detail

```
distance < 10m → high-poly (100k tris)
10-50m → medium (10k tris)
> 50m → low (1k tris)
```

هر mesh سه نسخه دارد و بر اساس فاصله camera انتخاب می‌شود.

### Hysteresis

بدون hysteresis: object در مرز LOD مدام بین دو سطح می‌پرد (flicker). با hysteresis: باید از مرز «کاملاً» رد شود تا سطح عوض شود.

## کد مهم

```ts
// Frustum culling
const planes = frustumPlanesFromViewProj(camera.projectionMatrix * camera.matrixWorldInverse);
scene.traverse(obj => {
  if (obj.isMesh) {
    const sphere = new Sphere(obj.geometry.boundingSphere);
    obj.visible = sphereVisible(sphere, planes);
  }
});

// LOD with hysteresis
const lod = new LodHysteresis([
  { maxDistance: 10, detail: 3 },
  { maxDistance: 50, detail: 2 },
  { maxDistance: Infinity, detail: 1 },
]);
mesh.userData.lodLevel = lod.update(camera.position.distanceTo(mesh.position));
```

## اشتباهات رایج

- ❌ Bounding sphere خیلی بزرگ → false positive (چیزهای نامرئی رندر می‌شوند).
- ❌ LOD بدون hysteresis → flicker در مرز.
- ❌ Occlusion query per frame → overhead بیشتر از سود.
- ❌ LOD برای object متحرک → surface popping مشهود.
- ❌ Culling برای object کوچک → ممکن است در distance محو شود ولی هنوز لازم است.

## Design Notes

- Frustum culling = رایگان (three.js خودش انجام می‌دهد).
- Occlusion culling = برای sceneهای پیچیده با دیوار.
- LOD = برای assetهای high-poly.
- Hysteresis = همیشه برای LOD.
- Screen-space LOD = بر اساس pixel size به جای distance (دقیق‌تر).

## جمع‌بندی

- Frustum = ۶ صفحه، sphere test.
- Occlusion = پشت دیوار؟
- LOD = distance → detail.
- Hysteresis = جلوگیری از flicker.
- Screen-space = pixel size metric.

## جلسهٔ بعد

جلسهٔ ۱۲۴ — Geometry & Texture Memory.

## لینک‌ها

- جلسهٔ ۱۲۲ — draw-calls-instancing
- جلسهٔ ۱۲۴ — geometry-texture-memory
- جلسهٔ ۱۲۳ — این جلسه
