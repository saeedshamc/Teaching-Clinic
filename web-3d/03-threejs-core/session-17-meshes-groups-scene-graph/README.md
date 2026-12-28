# جلسهٔ ۱۷ — Meshes، Groups و Scene Graph

## اهداف

- `THREE.Mesh`، `THREE.Group` و `THREE.Object3D` را بشناسید.
- Hierarchy بسازید: parent-child transforms.
- `findByName` و scene traversal را پیاده کنید.
- Pivot points برای rotation درست بسازید.

## پیش‌نیاز

جلسهٔ ۱۵، ۱۶

## مدت

۱٫۵ ساعت

## تئوری

### Object3D Hierarchy

```
Scene
└── Robot (Group)
    ├── Torso (Mesh)
    ├── Head (Group)
    │   ├── Skull (Mesh)
    │   └── Eyes (Mesh × ۲)
    ├── ArmL (Group) ← pivot at shoulder
    │   └── Elbow (Group) ← pivot at elbow
    └── LegL (Group)
```

هر Group یک pivot است — rotation آن حول origin خودش است نه center geometry.

### Local vs World Transform

```ts
child.position = (1, 0, 0)  // relative to parent
child.getWorldPosition()    // absolute position
```

وقتی parent حرکت می‌کند، همهٔ children هم حرکت می‌کنند — برای limbs و attachments عالی است.

### Pivot Trick

برای چرخش door دور لبه:
```ts
const hinge = new THREE.Group();
hinge.position.set(-1, 0, 0); // لبه
const door = new THREE.Mesh(geo, mat);
door.position.set(1, 0, 0);   // نسبت به hinge
hinge.add(door);              // حالا rotation.y hinge درست کار می‌کند
```

## کد مهم

### Robot builder

`createRobot()` یک Group با زیرگروه‌ها می‌سازد. هر limb یک Group pivot دارد که child mesh دارد.

### findByName

```ts
function findByName(root, name) {
  if (root.name === name) return root;
  for (const child of root.children) {
    const found = findByName(child, name);
    if (found) return found;
  }
  return null;
}
```

### userData برای refs

```ts
shoulder.userData.elbow = elbow; // دسترسی سریع به child group
```

## اشتباهات رایج

- ❌ rotation مستقیم روی Mesh به‌جای Group — pivot در مرکز geometry است.
- ❌ فراموش کردن `updateWorldMatrix()` قبل از `getWorldPosition`.
- ❌ clone() که children را share می‌کند — deep clone لازم است.
- ❌ naming inconsistency — "armL" vs "ArmLeft" vs "leftArm".

## Design Notes

- Group برای هر joint → IK/FK animation آسان‌تر.
- `name` property برای debugging و find.
- Hierarchy = logical structure، نه فقط visual.

## جمع‌بندی

- Group = pivot point برای rotation/scale.
- Children inherit parent transform.
- `findByName` برای runtime access به nodes.

## جلسهٔ بعد

جلسهٔ ۱۸ — Transformations: position، rotation، scale و matrix updates.

## لینک‌ها

- جلسهٔ ۱۰ — vectors و transforms (theory)
- جلسهٔ ۹۱ — animation mixer (skinning از همین hierarchy استفاده می‌کند)
