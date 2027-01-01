import { describe, it, expect } from 'vitest';
import { addToCart, removeFromCart, updateQuantity, cartTotal, cartItemCount, applyCoupon, cartTotalWithDiscount, searchProducts, filterProducts, sortProducts, validateCheckout, type Product, type Cart } from './ecommerce.js';

const product: Product = {
  id: 'chair-1', name: 'Ergonomic Chair', description: 'Comfortable office chair',
  price: 299, currency: 'USD', images: ['/chair.jpg'], modelUrl: '/chair.glb',
  variants: [
    { id: 'black', name: 'Black', color: '#000', priceDelta: 0, sku: 'CH-BLK' },
    { id: 'white', name: 'White', color: '#fff', priceDelta: 20, sku: 'CH-WHT' },
  ],
  inStock: true, rating: 4.5, reviews: 120,
};

const emptyCart: Cart = { items: [] };

describe('cart operations', () => {
  it('adds item to cart', () => {
    const cart = addToCart(emptyCart, product, 'black', 1);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].price).toBe(299);
  });
  it('increments quantity for same item', () => {
    let cart = addToCart(emptyCart, product, 'black', 1);
    cart = addToCart(cart, product, 'black', 2);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(3);
  });
  it('adds different variants separately', () => {
    let cart = addToCart(emptyCart, product, 'black', 1);
    cart = addToCart(cart, product, 'white', 1);
    expect(cart.items).toHaveLength(2);
  });
  it('removes item', () => {
    let cart = addToCart(emptyCart, product, 'black', 1);
    cart = removeFromCart(cart, 'chair-1', 'black');
    expect(cart.items).toHaveLength(0);
  });
  it('updates quantity', () => {
    let cart = addToCart(emptyCart, product, 'black', 1);
    cart = updateQuantity(cart, 'chair-1', 'black', 5);
    expect(cart.items[0].quantity).toBe(5);
  });
  it('removes when quantity = 0', () => {
    let cart = addToCart(emptyCart, product, 'black', 1);
    cart = updateQuantity(cart, 'chair-1', 'black', 0);
    expect(cart.items).toHaveLength(0);
  });
});

describe('cart totals', () => {
  it('calculates total', () => {
    let cart = addToCart(emptyCart, product, 'black', 2);
    cart = addToCart(cart, product, 'white', 1); // +20
    expect(cartTotal(cart)).toBe(299 * 2 + 319);
  });
  it('counts items', () => {
    let cart = addToCart(emptyCart, product, 'black', 2);
    cart = addToCart(cart, product, 'white', 1);
    expect(cartItemCount(cart)).toBe(3);
  });
});

describe('coupons', () => {
  it('applies discount', () => {
    let cart = addToCart(emptyCart, product, 'black', 1);
    cart = applyCoupon(cart, 'SAVE10', 10);
    expect(cartTotalWithDiscount(cart, 10)).toBeCloseTo(299 * 0.9);
  });
});

describe('product search/filter', () => {
  const products = [
    product,
    { ...product, id: 'table-1', name: 'Dining Table', price: 599, rating: 4.8, inStock: false },
  ];
  it('searches by name', () => {
    const results = searchProducts(products, 'ergonomic');
    expect(results).toHaveLength(1);
    expect(results[0].name).toContain('Chair');
  });
  it('filters by price', () => {
    const results = filterProducts(products, { maxPrice: 400 });
    expect(results).toHaveLength(1);
  });
  it('filters by stock', () => {
    const results = filterProducts(products, { inStock: true });
    expect(results).toHaveLength(1);
  });
  it('sorts by rating', () => {
    const sorted = sortProducts(products, 'rating');
    expect(sorted[0].rating).toBe(4.8);
  });
});

describe('checkout validation', () => {
  it('valid cart passes', () => {
    const cart = addToCart(emptyCart, product, 'black', 1);
    expect(validateCheckout(cart, [product]).valid).toBe(true);
  });
  it('empty cart fails', () => {
    expect(validateCheckout(emptyCart, [product]).valid).toBe(false);
  });
  it('out of stock fails', () => {
    const oosProduct = { ...product, inStock: false };
    const cart = addToCart(emptyCart, oosProduct, 'black', 1);
    const result = validateCheckout(cart, [oosProduct]);
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain('out of stock');
  });
});
