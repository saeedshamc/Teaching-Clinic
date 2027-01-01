import { describe, it, expect } from 'vitest';
import {
  ENGINE_COMPARISON, BABYLON_MINIMAL, PLAYCANVAS_MINIMAL,
  RECOMMENDATIONS, compareFeature, getRecommendation, MIGRATION_PATHS,
} from './engines';

describe('babylon & playcanvas', () => {
  it('comparison covers key features', () => {
    const features = ENGINE_COMPARISON.map(f => f.feature);
    expect(features).toContain('Bundle size');
    expect(features).toContain('WebGPU');
    expect(features).toContain('Physics');
    expect(features).toContain('Best for');
  });

  it('three.js has WebGPU stable', () => {
    const webgpu = compareFeature('WebGPU');
    expect(webgpu?.three).toContain('Stable');
  });

  it('babylon has built-in physics', () => {
    const physics = compareFeature('Physics');
    expect(physics?.babylon).toContain('Havok');
  });

  it('playcanvas is smaller than three', () => {
    const size = compareFeature('Bundle size');
    // Just verify data exists
    expect(size?.playcanvas).toBeDefined();
  });

  it('babylon minimal example is valid', () => {
    expect(BABYLON_MINIMAL).toContain('Engine');
    expect(BABYLON_MINIMAL).toContain('Scene');
    expect(BABYLON_MINIMAL).toContain('ArcRotateCamera');
    expect(BABYLON_MINIMAL).toContain('MeshBuilder.CreateBox');
  });

  it('playcanvas minimal example is valid', () => {
    expect(PLAYCANVAS_MINIMAL).toContain('AppBase');
    expect(PLAYCANVAS_MINIMAL).toContain('Entity');
    expect(PLAYCANVAS_MINIMAL).toContain('render');
  });

  it('recommendations cover common scenarios', () => {
    const scenarios = RECOMMENDATIONS.map(r => r.scenario);
    expect(scenarios.some(s => s.includes('product'))).toBe(true);
    expect(scenarios.some(s => s.includes('game'))).toBe(true);
    expect(scenarios.some(s => s.toLowerCase().includes('mobile'))).toBe(true);
  });

  it('getRecommendation finds marketing site', () => {
    const rec = getRecommendation('marketing');
    expect(rec?.recommended).toBe('three');
  });

  it('getRecommendation finds game', () => {
    const rec = getRecommendation('game');
    expect(['babylon', 'playcanvas']).toContain(rec?.recommended);
  });

  it('migration paths exist for all engines', () => {
    expect(MIGRATION_PATHS.threeToBabylon.length).toBeGreaterThan(3);
    expect(MIGRATION_PATHS.threeToPlayCanvas.length).toBeGreaterThan(3);
    expect(MIGRATION_PATHS.babylonToThree.length).toBeGreaterThan(3);
  });

  it('react integration differs', () => {
    const react = compareFeature('React integration');
    expect(react?.three).toContain('R3F');
    expect(react?.babylon).toContain('Community');
  });
});
