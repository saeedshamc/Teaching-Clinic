import { describe, it, expect } from 'vitest';
import { createInitialState, selectVariant, getVariant, calculatePrice, getConfigSummary, validateConfig, serializeConfig, deserializeConfig, configsEqual, type ProductConfig } from './configurator.js';

const chair: ProductConfig = {
  productId: 'chair-001',
  name: 'Ergonomic Chair',
  basePrice: 299,
  options: [
    {
      id: 'color', name: 'Color', type: 'color', defaultVariant: 'black',
      variants: [
        { id: 'black', name: 'Matte Black', color: '#1a1a1a', priceDelta: 0 },
        { id: 'white', name: 'Pearl White', color: '#f5f5f5', priceDelta: 20 },
        { id: 'red', name: 'Crimson', color: '#c00', priceDelta: 30 },
      ],
    },
    {
      id: 'material', name: 'Material', type: 'material', defaultVariant: 'fabric',
      variants: [
        { id: 'fabric', name: 'Breathable Fabric', priceDelta: 0 },
        { id: 'leather', name: 'Genuine Leather', priceDelta: 100 },
      ],
    },
    {
      id: 'size', name: 'Size', type: 'size', defaultVariant: 'medium',
      variants: [
        { id: 'small', name: 'Small', priceDelta: -30 },
        { id: 'medium', name: 'Medium', priceDelta: 0 },
        { id: 'large', name: 'Large', priceDelta: 30 },
      ],
    },
  ],
};

describe('initial state', () => {
  it('selects defaults', () => {
    const state = createInitialState(chair);
    expect(state.selected.color).toBe('black');
    expect(state.selected.material).toBe('fabric');
    expect(state.selected.size).toBe('medium');
  });
});

describe('variant selection', () => {
  it('changes variant', () => {
    let state = createInitialState(chair);
    state = selectVariant(state, 'color', 'red');
    expect(state.selected.color).toBe('red');
    // other selections unchanged
    expect(state.selected.material).toBe('fabric');
  });
  it('gets variant details', () => {
    const variant = getVariant(chair, 'color', 'white');
    expect(variant?.name).toBe('Pearl White');
    expect(variant?.priceDelta).toBe(20);
  });
});

describe('pricing', () => {
  it('calculates base price', () => {
    const state = createInitialState(chair);
    expect(calculatePrice(chair, state)).toBe(299);
  });
  it('adds variant deltas', () => {
    let state = createInitialState(chair);
    state = selectVariant(state, 'color', 'white'); // +20
    state = selectVariant(state, 'material', 'leather'); // +100
    state = selectVariant(state, 'size', 'large'); // +30
    expect(calculatePrice(chair, state)).toBe(449);
  });
  it('handles negative deltas', () => {
    let state = createInitialState(chair);
    state = selectVariant(state, 'size', 'small'); // -30
    expect(calculatePrice(chair, state)).toBe(269);
  });
});

describe('summary', () => {
  it('returns config summary', () => {
    let state = createInitialState(chair);
    state = selectVariant(state, 'color', 'red');
    const summary = getConfigSummary(chair, state);
    expect(summary[0]).toEqual({ option: 'Color', variant: 'Crimson', priceDelta: 30 });
  });
});

describe('validation', () => {
  it('valid when all selected', () => {
    const state = createInitialState(chair);
    expect(validateConfig(chair, state).valid).toBe(true);
  });
  it('invalid when missing', () => {
    const state = { selected: { color: 'black' } };
    const result = validateConfig(chair, state);
    expect(result.valid).toBe(false);
    expect(result.missing).toContain('Material');
  });
});

describe('serialization', () => {
  it('round-trips config', () => {
    let state = createInitialState(chair);
    state = selectVariant(state, 'color', 'red');
    const str = serializeConfig(state);
    const restored = deserializeConfig(str);
    expect(configsEqual(state, restored)).toBe(true);
  });
});
