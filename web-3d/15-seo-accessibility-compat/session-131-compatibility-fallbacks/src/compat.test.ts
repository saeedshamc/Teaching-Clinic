import { describe, it, expect } from 'vitest';
import { detectFeatures, determineFallbackLevel, isLowPowerMode, prefersReducedData, getDegradationPlan, staticFallback, supportReport, type FeatureSupport } from './compat.js';

const fullFeatures: FeatureSupport = {
  webgl2: true, webgpu: true, webxr: true,
  offscreenCanvas: true, workers: true,
  webgl2Compute: true, compressedTextures: true,
};

const minimalFeatures: FeatureSupport = {
  webgl2: false, webgpu: false, webxr: false,
  offscreenCanvas: false, workers: false,
  webgl2Compute: false, compressedTextures: false,
};

const webglOnly: FeatureSupport = {
  webgl2: true, webgpu: false, webxr: false,
  offscreenCanvas: false, workers: true,
  webgl2Compute: false, compressedTextures: true,
};

describe('feature detection', () => {
  it('returns safe defaults in Node', () => {
    const features = detectFeatures();
    expect(features.webgl2).toBe(false); // no document in Node
    expect(features.webgpu).toBe(false);
  });
});

describe('fallback level', () => {
  it('full for webgpu or webgl2', () => {
    expect(determineFallbackLevel(fullFeatures)).toBe('full');
    expect(determineFallbackLevel(webglOnly)).toBe('full');
  });
  it('static for no webgl', () => {
    expect(determineFallbackLevel(minimalFeatures)).toBe('static');
  });
});

describe('degradation plan', () => {
  it('full quality for webgpu', () => {
    const plan = getDegradationPlan(fullFeatures, false);
    expect(plan.shadows).toBe(true);
    expect(plan.postProcessing).toBe(true);
    expect(plan.maxPixelRatio).toBe(2);
  });
  it('reduced for webgl2 + low power', () => {
    const plan = getDegradationPlan(webglOnly, true);
    expect(plan.shadows).toBe(false);
    expect(plan.postProcessing).toBe(false);
    expect(plan.maxPixelRatio).toBe(1);
  });
  it('minimal for no webgl', () => {
    const plan = getDegradationPlan(minimalFeatures, false);
    expect(plan.shadows).toBe(false);
    expect(plan.animationQuality).toBe('none');
  });
});

describe('static fallback', () => {
  it('generates HTML fallback', () => {
    const html = staticFallback('Ergonomic Chair', '/chair.jpg');
    expect(html).toContain('Ergonomic Chair');
    expect(html).toContain('/chair.jpg');
    expect(html).toContain('not available');
  });
});

describe('support report', () => {
  it('generates readable report', () => {
    const report = supportReport(fullFeatures);
    expect(report).toContain('WebGL2: ✅');
    expect(report).toContain('WebGPU: ✅');
  });
  it('shows failures', () => {
    const report = supportReport(minimalFeatures);
    expect(report).toContain('WebGL2: ❌');
  });
});
