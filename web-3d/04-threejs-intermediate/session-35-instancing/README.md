# جلسهٔ ۳۵ — Instancing

## اهداف

- `InstancedMesh` را بفهمید — هزاران object با یک draw call.
- Instance data را مدیریت کنید.
- Per-instance color و transform را کنترل کنید.
- instancing vs individual meshes.

## پیش‌نیاز

جلسهٔ ۱۴ (performance), جلسهٔ ۱۷ (scene graph)

## مدت

۱٫۵ ساعت

## تئوری

### InstancedMesh — چرا؟

هر `Mesh` جداگانه = یک draw call. ۱۰۰۰ tree = ۱۰۰۰ draw calls = GPU bottleneck.

`InstancedMesh` = یک geometry + یک material + N transforms = **یک draw call**.

```ts
const mesh = new THREE.InstancedMesh(geometry, material, count);
// Set transform for each instance
mesh.setMatrixAt(i, matrix);
mesh.instanceMatrix.needsUpdate = true;
```

### Instance Data

| Property | Type | Purpose |
|---|---|---|
| instanceMatrix | InstancedBufferAttribute | transform per instance |
| instanceColor | InstancedBufferAttribute | color per instance (optional) |
| count | number | number of instances |

###

| Scenario | Use Instancing? |
|---|---|
| 1000 trees, same geometry | ✅ essential |
| 10 unique models | ❌ individual meshes |
| Particles | ✅ or use Points |
| Animated instances | ✅ with matrix updates |

### Limits

- همه instances همان geometry و material دارند.
- Per-instance data محدود است (matrix + color).
- نمی‌توانید per-instance texture داشته باشید (مگر با custom shader).

## کد مهم

```ts
// Create instanced mesh
const mesh = new THREE.InstancedMesh(geo, mat, count);
const matrix = new THREE.Matrix4();
for (let i = 0; i < count; i++) {
  matrix.makeTranslation(x, y, z);
  mesh.setMatrixAt(i, matrix);
}
scene.add(mesh);

// Per-instance color
mesh.setColorAt(i, new THREE.Color(1, 0, 0));
```

## اشتباهات رایج

- ❌ count را بعد از construction تغییر ندهید — باید recreate.
- ❌ instanceMatrix.needsUpdate را فراموش نکنید بعد از setMatrixAt.
- ❌ instanceColor.needsUpdate را هم بعد از setColorAt.
- ❌ برای objects با geometry متفاوت instancing نکنید.

## Design Notes

- Instancing برای foliage، crowds، particles — هر جا repetition.
- برای hero objects یا unique models — individual meshes.
- Memory: InstancedMesh خیلی کمتر — یک geometry shared.

## جمع‌بندی

- InstancedMesh = one draw call for N copies.
- Perfect for repeated geometry (trees, crowds, particles).
- Limited per-instance data — matrix + color.

## جلسهٔ بعد

جلسهٔ ۳۶ — LOD (Level of Detail).

## لینک‌ها

- جلسهٔ ۳۶ — LOD
- جلسهٔ ۱۴ — performance optimization
- جلسهٔ ۳۷ — particles/points
