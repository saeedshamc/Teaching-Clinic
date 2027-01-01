// 3D E-commerce — product catalog, cart, checkout flow, AR try-on.

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  modelUrl?: string;
  variants: ProductVariant[];
  inStock: boolean;
  rating: number;
  reviews: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  color?: string;
  size?: string;
  priceDelta: number;
  sku: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  price: number; // unit price at time of add
}

export interface Cart {
  items: CartItem[];
  couponCode?: string;
}

// Cart operations
export function addToCart(cart: Cart, product: Product, variantId: string, quantity = 1): Cart {
  const variant = product.variants.find(v => v.id === variantId);
  if (!variant) return cart;

  const existing = cart.items.find(i => i.productId === product.id && i.variantId === variantId);
  if (existing) {
    return {
      ...cart,
      items: cart.items.map(i =>
        i === existing ? { ...i, quantity: i.quantity + quantity } : i
      ),
    };
  }

  return {
    ...cart,
    items: [...cart.items, {
      productId: product.id,
      variantId,
      quantity,
      price: product.price + variant.priceDelta,
    }],
  };
}

export function removeFromCart(cart: Cart, productId: string, variantId: string): Cart {
  return {
    ...cart,
    items: cart.items.filter(i => !(i.productId === productId && i.variantId === variantId)),
  };
}

export function updateQuantity(cart: Cart, productId: string, variantId: string, quantity: number): Cart {
  if (quantity <= 0) return removeFromCart(cart, productId, variantId);
  return {
    ...cart,
    items: cart.items.map(i =>
      i.productId === productId && i.variantId === variantId ? { ...i, quantity } : i
    ),
  };
}

export function cartTotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function cartItemCount(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}

// Coupon codes
export function applyCoupon(cart: Cart, code: string, discountPercent: number): Cart {
  return { ...cart, couponCode: code };
}

export function cartTotalWithDiscount(cart: Cart, discountPercent = 0): number {
  const total = cartTotal(cart);
  return total * (1 - discountPercent / 100);
}

// Product search
export function searchProducts(products: Product[], query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.variants.some(v => v.name.toLowerCase().includes(q))
  );
}

// Filter products
export function filterProducts(products: Product[], filters: {
  minPrice?: number; maxPrice?: number; inStock?: boolean; minRating?: number;
}): Product[] {
  return products.filter(p => {
    if (filters.minPrice && p.price < filters.minPrice) return false;
    if (filters.maxPrice && p.price > filters.maxPrice) return false;
    if (filters.inStock !== undefined && p.inStock !== filters.inStock) return false;
    if (filters.minRating && p.rating < filters.minRating) return false;
    return true;
  });
}

// Sort products
export function sortProducts(products: Product[], by: 'price' | 'rating' | 'name'): Product[] {
  return [...products].sort((a, b) => {
    if (by === 'price') return a.price - b.price;
    if (by === 'rating') return b.rating - a.rating;
    return a.name.localeCompare(b.name);
  });
}

// Checkout validation
export function validateCheckout(cart: Cart, products: Product[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (cart.items.length === 0) errors.push('Cart is empty');

  for (const item of cart.items) {
    const product = products.find(p => p.id === item.productId);
    if (!product) {
      errors.push(`Product ${item.productId} not found`);
      continue;
    }
    if (!product.inStock) errors.push(`${product.name} is out of stock`);
    const variant = product.variants.find(v => v.id === item.variantId);
    if (!variant) errors.push(`Variant ${item.variantId} not found for ${product.name}`);
  }

  return { valid: errors.length === 0, errors };
}
