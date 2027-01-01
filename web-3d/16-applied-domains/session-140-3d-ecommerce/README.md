# جلسهٔ ۱۴۰ — 3D E-commerce

## اهداف

- Product catalog با 3D models.
- Cart management.
- Checkout validation.
- Variant selection.
- AR try-on (optional).

## پیش‌نیاز

جلسهٔ ۱۳۹ (generative-audio-art)

## مدت

۱ ساعت

## تئوری

### چرا 3D E-commerce؟

- محصول را "ببین" نه فقط عکس.
- Variant selection real-time.
- AR try-on = "در خانه‌ام ببینم".
- Conversion rate بالاتر.

### Product Model

```ts
interface Product {
  id: string; name: string; price: number;
  variants: ProductVariant[]; // color, size, material
  modelUrl?: string; // GLB for 3D
  inStock: boolean; rating: number;
}
```

### Cart

```ts
interface CartItem {
  productId: string; variantId: string;
  quantity: number; price: number; // snapshot at add time
}
```

### Variant Selection

```ts
// User selects color → update 3D model material
const variant = product.variants.find(v => v.id === selectedId);
mesh.material.color.set(variant.color);
// Price update: product.price + variant.priceDelta
```

### Checkout Flow

```
Cart → Validate (stock, variants) → Payment → Order confirmation
```

## کد مهم

```ts
// Add to cart
cart = addToCart(cart, product, 'black', 2);

// Calculate total
const total = cartTotal(cart);

// Validate before checkout
const { valid, errors } = validateCheckout(cart, products);
```

## اشتباهات رایج

- ❌ Price snapshot not taken → price changes break cart.
- ❌ No stock validation → overselling.
- ❌ Variant not preloaded → slow switching.
- ❌ No fallback for no-WebGL → lost sales.
- ❌ Heavy models → slow product page.

## Design Notes

- 360° view = standard.
- AR try-on = premium feature.
- Performance = conversion.
- Fallback = images always work.
- SEO = product schema.

## جمع‌بندی

- Product = catalog + variants + 3D model.
- Cart = items with price snapshot.
- Checkout = validate stock + variants.
- 3D = visualization + AR.
- Performance = critical for sales.

## جلسهٔ بعد

جلسهٔ ۱۴۱ — Educational & Scientific Visualization.

## لینک‌ها

- جلسهٔ ۱۳۹ — generative-audio-art
- جلسهٔ ۱۴۱ — educational-scientific-viz
- جلسهٔ ۱۴۰ — این جلسه
