# جلسهٔ ۱۳۲ — Product Configurator

## اهداف

- State management برای product variants.
- Material/color switching در Three.js.
- Price calculation با deltas.
- URL serialization برای shareable configs.
- Validation.

## پیش‌نیاز

جلسهٔ ۱۳۱ (compatibility-fallbacks)

## مدت

۱ ساعت

## تئوری

### چرا Product Configurator؟

در e-commerce، کاربر می‌خواهد محصول را customize کند — رنگ، جنس، سایز. در 3D این یعنی:
- Mesh/texture swap بر اساس انتخاب.
- Price update real-time.
- Shareable URL برای config.

### State Model

```ts
interface ConfigState {
  selected: Record<optionId, variantId>;
}
```

هر option (color, material, size) یک یا چند variant دارد. `defaultVariant` انتخاب اولیه است.

### Three.js Integration

```ts
// وقتی variant تغییر کرد
function applyVariant(product, state) {
  for (const option of product.options) {
    const variant = getVariant(product, option.id, state.selected[option.id]);
    if (option.type === 'color') {
      mesh.material.color.set(variant.color);
    } else if (option.type === 'material') {
      swapMaterial(variant.material);
    }
  }
}
```

### Price Calculation

```
total = basePrice + Σ variant.priceDelta
```

### URL Serialization

```ts
// → ?color=red&material=leather&size=large
const url = serializeConfig(state);
// کاربر می‌تواند لینک را share کند
```

## کد مهم

```ts
let state = createInitialState(product);
state = selectVariant(state, 'color', 'red');
const price = calculatePrice(product, state);
const summary = getConfigSummary(product, state);
const url = serializeConfig(state);
```

## اشتباهات رایج

- ❌ Mutable state → React re-render issues.
- ❌ No validation → invalid combos.
- ❌ Price calculation در render → slow.
- ❌ No URL sync → back button broken.
- ❌ Texture load per variant → slow switching.

## Design Notes

- Immutable state updates.
- Preload variant textures.
- Smooth transitions بین variants.
- Price update animation.
- Shareable URLs = viral.

## جمع‌بندی

- State = option → variant mapping.
- Price = base + deltas.
- Serialization = URL params.
- Validation = required options.
- Three.js = material/texture swap.

## جلسهٔ بعد

جلسهٔ ۱۳۳ — 3D Portfolio & Landing.

## لینک‌ها

- جلسهٔ ۱۳۱ — compatibility-fallbacks
- جلسهٔ ۱۳۳ — 3d-portfolio-landing
- جلسهٔ ۱۳۲ — این جلسه
