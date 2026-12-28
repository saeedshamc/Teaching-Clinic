# جلسهٔ ۱۵ — Geometries و BufferGeometry

## اهداف

- `THREE.BufferGeometry` را بفهمید: positions، normals، uvs، index.
- Geometryهای built-in (Box، Sphere، Plane) و custom بسازید.
- Procedural geometry با vertex displacement بسازید.
- `computeVertexNormals()` و `computeBoundingSphere()` را به‌کار ببرید.

## پیش‌نیاز

جلسهٔ ۱۴

## مدت

۱٫۵ ساعت

## تئوری

### Anatomy of BufferGeometry

```ts
geometry.attributes.position  // Float32Array: x,y,z per vertex
geometry.attributes.normal    // برای lighting
geometry.attributes.uv        // برای texturing
geometry.index                // Uint16Array: triangle indices
```

Vertices اشتراکی‌اند — یک sphere با ۱۰۰۰ face فقط ~۵۰۰ vertex دارد چون index ها reuse می‌کنند.

### ساختار داده

```
positions: [x0,y0,z0, x1,y1,z1, ...]  // 3 floats per vertex
indices:   [0,1,2, 2,3,0, ...]         // triangles
normals:   [nx,ny,nz, ...]             // per vertex
uvs:       [u0,v0, u1,v1, ...]         // per vertex
```

### Why indexed?

- بدون index: هر triangle ۳ vertices مستقل → duplicates
- با index: vertices اشتراکی → نصف داده برای sphere/box

## کد مهم

### Custom pyramid

```ts
geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
geo.setIndex(indices);
geo.computeVertexNormals(); // normals را خودکار حساب کن
```

### Wave plane

```ts
const geo = new THREE.PlaneGeometry(10, 10, 32, 32);
const pos = geo.attributes.position;
for (let i = 0; i < pos.count; i++) {
  pos.setZ(i, Math.sin(pos.getX(i)) * Math.cos(pos.getY(i)));
}
geo.computeVertexNormals(); // normals باید بعد از displacement آپدیت شوند
```

### TubeGeometry از Curve

```ts
class MyCurve extends THREE.Curve<Vector3> {
  getPoint(t: number) { return new Vector3(...); }
}
new THREE.TubeGeometry(new MyCurve(), tubularSegments, radius, radialSegments);
```

## اشتباهات رایج

- ❌ فراموش `computeVertexNormals()` بعد از vertex displacement → lighting غلط.
- ❌ index فراموش → duplicate vertices → z-fighting و memory waste.
- ❌ استفاده از `Geometry` (deprecated) به‌جای `BufferGeometry`.
- ❌ normals normalize نکردن برای custom geometry.

## Design Notes

- `flatShading: true` روی material برای low-poly look.
- Segments بیشتر = smooth‌تر ولی heavier — balance کنید.
- Procedural geometry برای infinite variation بدون asset files.

## جمع‌بندی

- BufferGeometry = raw vertex data + index.
- `computeVertexNormals()` بعد از هر تغییر positions.
- Curve → Tube برای shapes پیچیده.

## جلسهٔ بعد

جلسهٔ ۱۶ — Materials.

## لینک‌ها

- جلسهٔ ۷ — GPU و draw calls (چرا instancing مهم است)
- جلسهٔ ۳۵ — instancing (فاز ۳)
