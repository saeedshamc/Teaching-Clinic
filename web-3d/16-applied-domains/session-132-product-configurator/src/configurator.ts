// Product configurator — variants, materials, options, state management.

export interface ProductVariant {
  id: string;
  name: string;
  color?: string;
  material?: string;
  priceDelta: number;
  thumbnail?: string;
}

export interface ProductOption {
  id: string;
  name: string;
  type: 'color' | 'material' | 'size' | 'feature';
  variants: ProductVariant[];
  defaultVariant: string;
}

export interface ProductConfig {
  productId: string;
  name: string;
  basePrice: number;
  options: ProductOption[];
}

// Configuration state
export interface ConfigState {
  selected: Record<string, string>; // optionId -> variantId
}

export function createInitialState(product: ProductConfig): ConfigState {
  const selected: Record<string, string> = {};
  for (const option of product.options) {
    selected[option.id] = option.defaultVariant;
  }
  return { selected };
}

export function selectVariant(state: ConfigState, optionId: string, variantId: string): ConfigState {
  return { ...state, selected: { ...state.selected, [optionId]: variantId } };
}

export function getVariant(product: ProductConfig, optionId: string, variantId: string): ProductVariant | undefined {
  const option = product.options.find(o => o.id === optionId);
  return option?.variants.find(v => v.id === variantId);
}

export function calculatePrice(product: ProductConfig, state: ConfigState): number {
  let total = product.basePrice;
  for (const option of product.options) {
    const variantId = state.selected[option.id];
    const variant = option.variants.find(v => v.id === variantId);
    if (variant) total += variant.priceDelta;
  }
  return total;
}

export function getConfigSummary(product: ProductConfig, state: ConfigState): { option: string; variant: string; priceDelta: number }[] {
  return product.options.map(option => {
    const variant = option.variants.find(v => v.id === state.selected[option.id]);
    return {
      option: option.name,
      variant: variant?.name || 'Unknown',
      priceDelta: variant?.priceDelta || 0,
    };
  });
}

// Validation — ensure all required options selected
export function validateConfig(product: ProductConfig, state: ConfigState): { valid: boolean; missing: string[] } {
  const missing = product.options
    .filter(o => !state.selected[o.id])
    .map(o => o.name);
  return { valid: missing.length === 0, missing };
}

// URL serialization for shareable configs
export function serializeConfig(state: ConfigState): string {
  return Object.entries(state.selected)
    .map(([k, v]) => `${k}=${v}`)
    .join('&');
}

export function deserializeConfig(str: string): ConfigState {
  const selected: Record<string, string> = {};
  str.split('&').forEach(pair => {
    const [k, v] = pair.split('=');
    if (k && v) selected[k] = v;
  });
  return { selected };
}

// Compare two configs
export function configsEqual(a: ConfigState, b: ConfigState): boolean {
  const keys = Object.keys(a.selected);
  return keys.length === Object.keys(b.selected).length &&
    keys.every(k => a.selected[k] === b.selected[k]);
}
