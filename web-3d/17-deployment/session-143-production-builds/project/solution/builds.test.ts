import { describe, it, expect } from 'vitest';
import { viteProductionConfig, analyzeBundle, recommendChunks, checkBuildTargets, ASSET_CHECKLIST, SIZE_TARGETS, type BundleAnalysis } from './builds.js';

describe('build config', () => {
  it('returns production config', () => {
    const config = viteProductionConfig();
    expect(config.minify).toBe(true);
    expect(config.sourcemap).toBe(false);
    expect(config.compression).toBe('brotli');
  });
});

describe('bundle analysis', () => {
  it('calculates sizes correctly', () => {
    const files = [
      { name: 'main.js', size: 200, type: 'js' as const },
      { name: 'vendor.js', size: 300, type: 'js' as const },
      { name: 'style.css', size: 30, type: 'css' as const },
      { name: 'model.glb', size: 1000, type: 'asset' as const },
    ];
    const analysis = analyzeBundle(files);
    expect(analysis.jsSize).toBe(500);
    expect(analysis.cssSize).toBe(30);
    expect(analysis.assetSize).toBe(1000);
    expect(analysis.totalSize).toBe(1530);
    expect(analysis.largestChunk).toBe('model.glb');
  });
  it('warns for large bundles', () => {
    const files = [
      { name: 'huge.js', size: 600, type: 'js' as const },
      { name: 'big.css', size: 100, type: 'css' as const },
    ];
    const analysis = analyzeBundle(files);
    expect(analysis.warnings.length).toBeGreaterThan(0);
  });
});

describe('chunk recommendations', () => {
  it('recommends three chunk', () => {
    const chunks = recommendChunks(['src/main.tsx', 'node_modules/three/index.js']);
    expect(chunks.some(c => c.name === 'three')).toBe(true);
  });
  it('recommends vendor chunk', () => {
    const chunks = recommendChunks(['src/App.tsx', 'node_modules/react/index.js']);
    expect(chunks.some(c => c.name === 'vendor')).toBe(true);
  });
});

describe('build targets', () => {
  const goodAnalysis: BundleAnalysis = {
    totalSize: 1000, jsSize: 300, cssSize: 30, assetSize: 500,
    chunks: [], largestChunk: 'main.js', warnings: [],
  };
  it('passes for good build', () => {
    expect(checkBuildTargets(goodAnalysis).passed).toBe(true);
  });
  it('fails for oversized JS', () => {
    const bad = { ...goodAnalysis, jsSize: 600 };
    const result = checkBuildTargets(bad);
    expect(result.passed).toBe(false);
    expect(result.failures[0]).toContain('JS');
  });
});

describe('checklists', () => {
  it('has asset checklist', () => {
    expect(ASSET_CHECKLIST.length).toBeGreaterThanOrEqual(8);
  });
  it('has size targets', () => {
    expect(SIZE_TARGETS.js).toBe(500);
    expect(SIZE_TARGETS.total).toBe(2000);
  });
});
