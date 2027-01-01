# راه‌حل تمرین‌های جلسهٔ ۱۳۲

## ۱. Initial state

```ts
const product = { basePrice: 100, options: [
  { id: 'color', defaultVariant: 'red', variants: [{id:'red',priceDelta:0}] },
  { id: 'size', defaultVariant: 'M', variants: [{id:'M',priceDelta:0}] },
]};
createInitialState(product).selected === { color: 'red', size: 'M' };
```

## ۲. Price calculation

```ts
// basePrice + sum of deltas
calculatePrice(product, state) === 100 + 20 - 10 + 5 = 115;
```

## ۳. Variant selection

```ts
const s1 = createInitialState(product);
const s2 = selectVariant(s1, 'color', 'blue');
// s1 unchanged (immutable), s2.selected.color === 'blue'
```

## ۴. URL serialization

```ts
const str = serializeConfig(state); // "color=red&size=M"
const restored = deserializeConfig(str);
configsEqual(state, restored) === true;
```

## ۵. Validation

```ts
const bad = { selected: { color: 'red' } }; // missing size
validateConfig(product, bad).valid === false;
validateConfig(product, bad).missing === ['Size'];
```

## ۶. Complex product

```ts
const complex = { basePrice: 500, options: [color, material, size, feature] };
// همه optionها independent — هر combo معتبر است
```

## ۷. Three.js integration

```ts
function applyVariantToMesh(mesh: THREE.Mesh, variant: ProductVariant) {
  if (variant.color) mesh.material.color.set(variant.color);
  if (variant.material === 'leather') {
    mesh.material.roughness = 0.3;
    mesh.material.metalness = 0.1;
  } else {
    mesh.material.roughness = 0.8;
  }
}
```

## ۸. Config history

```ts
class ConfigHistory {
  private past: ConfigState[] = [];
  private future: ConfigState[] = [];
  push(state: ConfigState) { this.past.push(state); this.future = []; }
  undo(current: ConfigState): ConfigState | null {
    const prev = this.past.pop();
    if (prev) { this.future.push(current); return prev; }
    return null;
  }
  redo(current: ConfigState): ConfigState | null {
    const next = this.future.pop();
    if (next) { this.past.push(current); return next; }
    return null;
  }
}
```
