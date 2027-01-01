# جلسهٔ ۱۴۷ — Capstone: Product Configurator with 3D

## اهداف

- Complete product configurator با 3D integration.
- Variant selection → material/texture update.
- Price calculation با deltas.
- SKU generation.
- URL serialization.
- Validation.

## پیش‌نیاز

جلسهٔ ۱۴۶ (capstone-scroll-landing)

## مدت

۲ ساعت

## تئوری

### Complete Configurator Features

| Feature | Implementation |
|---|---|
| Variant selection | Options → variants → state |
| 3D material update | color, roughness, metalness |
| Price calculation | base + deltas × quantity |
| SKU generation | product + variant IDs |
| URL sharing | serialize config → params |
| Validation | stock, variants, quantity |

### Three.js Integration

```ts
// When variant changes
const props = getMaterialProperties(product, state);
mesh.material.color.set(props.color);
mesh.material.roughness = props.roughness;
mesh.material.metalness = props.metalness;
```

### SKU Generation

```ts
// → CHAIR-001-BLACK-FABRIC-MEDIUM
const sku = generateSKU(product, state);
```

### Coupon Support

```ts
state = applyCoupon(state, 'SAVE10', 10);
const finalPrice = calculateDiscountedPrice(product, state, 10);
```

## کد مهم

```ts
let state = createConfiguratorState(product);
state = selectVariant(state, 'color', 'red');
state = updateQuantity(state, 2);
const price = calculatePrice(product, state);
const sku = generateSKU(product, state);
const url = serializeConfig(state);
```

## اشتباهات رایج

- ❌ Price snapshot not taken → inconsistent.
- ❌ No validation → invalid orders.
- ❌ Variant texture not preloaded → slow.
- ❌ No URL sync → back button broken.
- ❌ No mobile fallback → lost sales.

## Design Notes

- Real-time = instant feedback.
- Visual = see before buy.
- Validation = prevent errors.
- Shareable = viral.
- Performance = conversion.

## جمع‌بندی

- Configurator = options + variants + state.
- 3D = material/texture updates.
- Price = base + deltas × qty.
- SKU = unique identifier.
- URL = shareable config.
- Validation = data integrity.

## جلسهٔ بعد

جلسهٔ ۱۴۸ — Capstone: 3D Data Viz Dashboard.

## لینک‌ها

- جلسهٔ ۱۴۶ — capstone-scroll-landing
- جلسهٔ ۱۴۸ — capstone-data-viz-dashboard
- جلسهٔ ۱۴۷ — این جلسه
