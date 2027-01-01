import { describe, it, expect } from 'vitest';
import { createConfiguratorState, selectVariant, updateQuantity, calculatePrice, applyCoupon, calculateDiscountedPrice, getMaterialProperties, generateSKU, validateConfigurator, serializeConfig, deserializeConfig, type ConfiguratorProduct } from './capstone.js';

const chair: ConfiguratorProduct = {
  id: 'chair-001',
  name: 'Ergonomic Chair',
  description: 'Premium office chair',
  basePrice: 299,
  currency: 'USD',
  modelUrl: '/models/chair.glb',
  thumbnailUrl: '/thumbs/chair.jpg',
  inStock: true,
  options: [
    {
      id: 'color', name: 'Color', type: 'color', defaultVariant: 'black',
      variants: [
        { id: 'black', name: 'Matte Black', color: '#1a1a1a', priceDelta: 0, sku: 'BLK' },
        { id: 'white', name: 'Pearl White', color: '#f5f5f5', priceDelta: 20, sku: 'WHT' },
        { id: 'red', name: 'Crimson', color: '#c00', priceDelta: 30, sku: 'RED' },
      ],
    },
    {
      id: 'material', name: 'Upholstery', type: 'material', defaultVariant: 'fabric',
      variants: [
        { id: 'fabric', name: 'Breathable Fabric', material: 'fabric', priceDelta: 0, sku: 'FAB' },
        { id: 'leather', name: 'Genuine Leather', material: 'leather', priceDelta: 100, sku: 'LEA' },
      ],
    },
    {
      id: 'size', name: 'Size', type: 'size', defaultVariant: 'medium',
      variants: [
        { id: 'small', name: 'Small', priceDelta: -30, sku: 'S' },
        { id: 'medium', name: 'Medium', priceDelta: 0, sku: 'M' },
        { id: 'large', name: 'Large', priceDelta: 30, sku: 'L' },
      ],
    },
  ],
};

describe('state management', () => {
  it('creates initial state', () => {
    const state = createConfiguratorState(chair);
    expect(state.selected.color).toBe('black');
    expect(state.selected.material).toBe('fabric');
    expect(state.selected.size).toBe('medium');
    expect(state.quantity).toBe(1);
  });
  it('selects variant', () => {
    let state = createConfiguratorState(chair);
    state = selectVariant(state, 'color', 'red');
    expect(state.selected.color).toBe('red');
  });
  it('updates quantity', () => {
    let state = createConfiguratorState(chair);
    state = updateQuantity(state, 5);
    expect(state.quantity).toBe(5);
  });
});

describe('pricing', () => {
  it('calculates base price', () => {
    const state = createConfiguratorState(chair);
    expect(calculatePrice(chair, state)).toBe(299);
  });
  it('adds variant deltas', () => {
    let state = createConfiguratorState(chair);
    state = selectVariant(state, 'color', 'white'); // +20
    state = selectVariant(state, 'material', 'leather'); // +100
    state = selectVariant(state, 'size', 'large'); // +30
    expect(calculatePrice(chair, state)).toBe(449);
  });
  it('multiplies by quantity', () => {
    let state = createConfiguratorState(chair);
    state = updateQuantity(state, 3);
    expect(calculatePrice(chair, state)).toBe(897);
  });
  it('applies discount', () => {
    const state = createConfiguratorState(chair);
    const discounted = calculateDiscountedPrice(chair, state, 10);
    expect(discounted).toBeCloseTo(269.1);
  });
});

describe('material properties', () => {
  it('gets fabric properties', () => {
    const state = createConfiguratorState(chair);
    const props = getMaterialProperties(chair, state);
    expect(props.roughness).toBe(0.8); // fabric
    expect(props.metalness).toBe(0);
  });
  it('gets leather properties', () => {
    let state = createConfiguratorState(chair);
    state = selectVariant(state, 'material', 'leather');
    const props = getMaterialProperties(chair, state);
    expect(props.roughness).toBe(0.3);
    expect(props.metalness).toBe(0.1);
  });
});

describe('SKU generation', () => {
  it('generates unique SKU', () => {
    const state = createConfiguratorState(chair);
    const sku = generateSKU(chair, state);
    expect(sku).toContain('CHAIR-001');
    expect(sku).toContain('BLACK');
    expect(sku).toContain('FABRIC');
    expect(sku).toContain('MEDIUM');
  });
});

describe('validation', () => {
  it('valid config passes', () => {
    const state = createConfiguratorState(chair);
    expect(validateConfigurator(chair, state).valid).toBe(true);
  });
  it('out of stock fails', () => {
    const oos = { ...chair, inStock: false };
    const state = createConfiguratorState(oos);
    expect(validateConfigurator(oos, state).valid).toBe(false);
  });
});

describe('serialization', () => {
  it('round-trips config', () => {
    let state = createConfiguratorState(chair);
    state = selectVariant(state, 'color', 'red');
    state = updateQuantity(state, 2);
    const str = serializeConfig(state);
    const restored = deserializeConfig(str);
    expect(restored.selected.color).toBe('red');
    expect(restored.quantity).toBe(2);
  });
});
