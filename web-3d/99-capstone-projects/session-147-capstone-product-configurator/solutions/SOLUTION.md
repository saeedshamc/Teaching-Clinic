# راه‌حل تمرین‌های جلسهٔ ۱۴۷

## ۱. Initial state

```ts
const state = createConfiguratorState(chair);
state.selected.color === 'black';
state.selected.material === 'fabric';
state.selected.size === 'medium';
state.quantity === 1;
```

## ۲. Price calculation

```ts
let state = createConfiguratorState(chair);
state = selectVariant(state, 'color', 'white'); // +20
state = selectVariant(state, 'material', 'leather'); // +100
state = selectVariant(state, 'size', 'large'); // +30
calculatePrice(chair, state) === 449;
```

## ۳. Variant selection

```ts
state = selectVariant(state, 'color', 'red');
state = selectVariant(state, 'material', 'leather');
// هر دو independent — هر دو تغییر می‌کنند
```

## ۴. Material properties

```ts
state = selectVariant(state, 'material', 'leather');
const props = getMaterialProperties(chair, state);
props.roughness === 0.3; // leather
props.metalness === 0.1;
```

## ۵. SKU generation

```ts
generateSKU(chair, state) === 'CHAIR-001-BLACK-LEATHER-MEDIUM';
// یا similar format
```

## ۶. Validation

```ts
const bad = { selected: {}, quantity: 1 };
validateConfigurator(chair, bad).valid === false;
validateConfigurator(chair, bad).errors.length > 0;
```

## ۷. Full configurator UI

```tsx
function ProductConfigurator({ product }) {
  const [state, setState] = useState(createConfiguratorState(product));
  
  return (
    <div className="configurator">
      <div className="options">
        {product.options.map(option => (
          <OptionSelector
            key={option.id}
            option={option}
            selected={state.selected[option.id]}
            onSelect={(v) => setState(selectVariant(state, option.id, v))}
          />
        ))}
      </div>
      <div className="viewer">
        <Canvas><ProductModel product={product} state={state} /></Canvas>
      </div>
      <div className="summary">
        <p>Price: ${calculatePrice(product, state)}</p>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}
```

## ۸. AR integration

```ts
async function tryInAR(product: ConfiguratorProduct, state: ConfiguratorState) {
  const session = await navigator.xr.requestSession('immersive-ar');
  // Load model, apply material properties
  const model = await loadGLB(product.modelUrl);
  applyMaterial(model, getMaterialProperties(product, state));
  // Hit test → place in real world
}
```
