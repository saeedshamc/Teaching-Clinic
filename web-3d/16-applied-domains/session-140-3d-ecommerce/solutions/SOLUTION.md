# راه‌حل تمرین‌های جلسهٔ ۱۴۰

## ۱. Add to cart

```ts
const cart = addToCart(emptyCart, product, 'black', 1);
cart.items[0].price === product.price; // 299
```

## ۲. Cart total

```ts
let cart = addToCart(emptyCart, product, 'black', 2);
cart = addToCart(cart, product, 'white', 1); // +20
cartTotal(cart) === 299*2 + 319; // 917
```

## ۳. Variant pricing

```ts
const variant = product.variants.find(v => v.id === 'white');
// variant.priceDelta === 20
// cart item price = 299 + 20 = 319
```

## ۴. Remove item

```ts
cart = removeFromCart(cart, 'chair-1', 'black');
cart.items.find(i => i.variantId === 'black') === undefined;
```

## ۵. Checkout validation

```ts
const oos = { ...product, inStock: false };
const cart = addToCart(emptyCart, oos, 'black', 1);
validateCheckout(cart, [oos]).errors[0].includes('out of stock');
```

## ۶. Product search

```ts
searchProducts(products, 'chair') // → matching products
searchProducts(products, 'ergonomic') // → chair only
```

## ۷. Full checkout flow

```ts
function checkout(cart: Cart, products: Product[]) {
  const { valid, errors } = validateCheckout(cart, products);
  if (!valid) return { success: false, errors };
  const order = {
    items: cart.items,
    total: cartTotal(cart),
    timestamp: Date.now(),
  };
  return { success: true, order };
}
```

## ۸. AR try-on

```ts
// WebXR hit test → place product
session.addEventListener('select', async () => {
  const hit = await session.requestHitTest(ray);
  if (hit.results.length > 0) {
    const pose = hit.results[0].getPose(refSpace);
    productModel.position.copy(pose.transform.position);
    productModel.scale.setScalar(1); // real-world scale
  }
});
```
