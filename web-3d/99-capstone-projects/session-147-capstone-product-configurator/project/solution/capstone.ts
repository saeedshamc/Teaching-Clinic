// Capstone: Product Configurator with 3D — variants, materials, AR, checkout.

export interface ConfiguratorProduct {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  currency: string;
  modelUrl: string;
  thumbnailUrl: string;
  options: ConfiguratorOption[];
  inStock: boolean;
}

export interface ConfiguratorOption {
  id: string;
  name: string;
  type: 'color' | 'material' | 'size' | 'feature';
  variants: ConfiguratorVariant[];
  defaultVariant: string;
}

export interface ConfiguratorVariant {
  id: string;
  name: string;
  color?: string;
  material?: string;
  texture?: string;
  priceDelta: number;
  sku: string;
  thumbnail?: string;
}

export interface ConfiguratorState {
  selected: Record<string, string>;
  quantity: number;
  couponCode?: string;
}

export function createConfiguratorState(product: ConfiguratorProduct): ConfiguratorState {
  const selected: Record<string, string> = {};
  for (const option of product.options) {
    selected[option.id] = option.defaultVariant;
  }
  return { selected, quantity: 1 };
}

export function selectVariant(state: ConfiguratorState, optionId: string, variantId: string): ConfiguratorState {
  return { ...state, selected: { ...state.selected, [optionId]: variantId } };
}

export function updateQuantity(state: ConfiguratorState, quantity: number): ConfiguratorState {
  return { ...state, quantity: Math.max(1, quantity) };
}

export function getSelectedVariant(product: ConfiguratorProduct, optionId: string, variantId: string): ConfiguratorVariant | undefined {
  const option = product.options.find(o => o.id === optionId);
  return option?.variants.find(v => v.id === variantId);
}

export function calculatePrice(product: ConfiguratorProduct, state: ConfiguratorState): number {
  let total = product.basePrice;
  for (const option of product.options) {
    const variant = getSelectedVariant(product, option.id, state.selected[option.id]);
    if (variant) total += variant.priceDelta;
  }
  return total * state.quantity;
}

export function applyCoupon(state: ConfiguratorState, code: string, discountPercent: number): ConfiguratorState {
  return { ...state, couponCode: code };
}

export function calculateDiscountedPrice(product: ConfiguratorProduct, state: ConfiguratorState, discountPercent = 0): number {
  const total = calculatePrice(product, state);
  return total * (1 - discountPercent / 100);
}

// Get 3D material properties for selected variants
export function getMaterialProperties(product: ConfiguratorProduct, state: ConfiguratorState): {
  color?: string;
  roughness: number;
  metalness: number;
  texture?: string;
} {
  const props: { color?: string; roughness: number; metalness: number; texture?: string } = {
    roughness: 0.5,
    metalness: 0.0,
  };

  for (const option of product.options) {
    const variant = getSelectedVariant(product, option.id, state.selected[option.id]);
    if (!variant) continue;

    if (variant.color) props.color = variant.color;
    if (variant.texture) props.texture = variant.texture;

    // Material-based properties
    if (variant.material === 'leather') {
      props.roughness = 0.3;
      props.metalness = 0.1;
    } else if (variant.material === 'metal') {
      props.roughness = 0.2;
      props.metalness = 0.9;
    } else if (variant.material === 'fabric') {
      props.roughness = 0.8;
      props.metalness = 0.0;
    }
  }

  return props;
}

// Generate SKU for configured product
export function generateSKU(product: ConfiguratorProduct, state: ConfiguratorState): string {
  const parts = [product.id];
  for (const option of product.options) {
    parts.push(state.selected[option.id]);
  }
  return parts.join('-').toUpperCase();
}

// Validate configuration
export function validateConfigurator(product: ConfiguratorProduct, state: ConfiguratorState): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!product.inStock) errors.push('Product is out of stock');
  if (state.quantity < 1) errors.push('Quantity must be at least 1');

  for (const option of product.options) {
    const variantId = state.selected[option.id];
    if (!variantId) {
      errors.push(`Missing selection for ${option.name}`);
    } else if (!option.variants.find(v => v.id === variantId)) {
      errors.push(`Invalid variant for ${option.name}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

// Serialize config to URL params
export function serializeConfig(state: ConfiguratorState): string {
  const params = Object.entries(state.selected)
    .map(([k, v]) => `${k}=${v}`)
    .join('&');
  return `${params}&qty=${state.quantity}`;
}

export function deserializeConfig(str: string): ConfiguratorState {
  const selected: Record<string, string> = {};
  let quantity = 1;
  str.split('&').forEach(pair => {
    const [k, v] = pair.split('=');
    if (k === 'qty') quantity = parseInt(v) || 1;
    else if (k && v) selected[k] = v;
  });
  return { selected, quantity };
}
