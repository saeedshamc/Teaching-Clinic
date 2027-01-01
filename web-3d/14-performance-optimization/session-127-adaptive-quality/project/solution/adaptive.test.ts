import { describe, it, expect } from 'vitest';
import { getTierSettings, DynamicResolution, QualityManager, detectInitialQuality, type QualityTier } from './adaptive.js';

describe('quality tiers', () => {
  it('returns settings for each tier', () => {
    expect(getTierSettings('low').pixelRatio).toBe(0.5);
    expect(getTierSettings('high').pixelRatio).toBe(1.0);
    expect(getTierSettings('ultra').pixelRatio).toBe(2.0);
  });
  it('higher tier = more features', () => {
    expect(getTierSettings('high').shadowMapSize).toBeGreaterThan(getTierSettings('low').shadowMapSize);
    expect(getTierSettings('ultra').postProcessing).toBe(true);
    expect(getTierSettings('low').postProcessing).toBe(false);
  });
});

describe('dynamic resolution', () => {
  it('decreases scale when frame time is high', () => {
    const dr = new DynamicResolution(0.5, 2.0, 60, 10);
    // Simulate slow frames
    for (let i = 0; i < 20; i++) dr.update(25); // 25ms = 40fps
    expect(dr.scale).toBeLessThan(1.0);
  });
  it('increases scale when frame time is low', () => {
    const dr = new DynamicResolution(0.5, 2.0, 60, 10);
    for (let i = 0; i < 20; i++) dr.update(8); // 8ms = 125fps
    expect(dr.scale).toBeGreaterThan(0.9);
  });
  it('respects min/max bounds', () => {
    const dr = new DynamicResolution(0.5, 1.0, 60, 10);
    for (let i = 0; i < 50; i++) dr.update(100); // very slow
    expect(dr.scale).toBeGreaterThanOrEqual(0.5);
  });
});

describe('quality manager', () => {
  it('starts at high', () => {
    const qm = new QualityManager(60, 120, 30);
    expect(qm.currentTier).toBe('high');
  });
  it('downgrades on sustained bad performance', () => {
    const qm = new QualityManager(60, 120, 10);
    // Feed bad frames
    for (let i = 0; i < 15; i++) qm.update(25); // 25ms = 40fps
    expect(['medium', 'low']).toContain(qm.currentTier);
  });
  it('upgrades on sustained good performance', () => {
    const qm = new QualityManager(60, 10, 30);
    qm.update(30); // downgrade first
    for (let i = 0; i < 15; i++) qm.update(10); // very fast
    expect(qm.currentTier).not.toBe('low');
  });
});

describe('initial quality detection', () => {
  it('returns a valid tier', () => {
    const tier = detectInitialQuality();
    expect(['low', 'medium', 'high', 'ultra']).toContain(tier);
  });
});
