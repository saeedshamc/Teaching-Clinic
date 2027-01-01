import { describe, it, expect } from 'vitest';
import { estimateDracoSize, estimateMeshoptSize, estimateKTX2Size, estimateNetworkCompression, totalAssetSize, decompressionTime, recommendCompression, streamingBudget } from './compression.js';

describe('geometry compression', () => {
  it('draco achieves ~85% reduction', () => {
    const original = 10 * 1024 * 1024; // 10MB
    const compressed = estimateDracoSize(original);
    expect(compressed).toBeLessThan(original * 0.2);
    expect(compressed).toBeGreaterThan(original * 0.1);
  });
  it('meshopt is slightly larger than draco', () => {
    const original = 5 * 1024 * 1024;
    expect(estimateMeshoptSize(original)).toBeGreaterThan(estimateDracoSize(original));
  });
  it('meshopt decodes faster', () => {
    const size = 2 * 1024 * 1024;
    expect(decompressionTime(size, 'meshopt')).toBeLessThan(decompressionTime(size, 'draco'));
  });
});

describe('texture compression', () => {
  it('KTX2 ASTC is much smaller than RGBA8', () => {
    const astc = estimateKTX2Size(1024, 1024, 'astc');
    const rgba8 = estimateKTX2Size(1024, 1024, 'rgba8');
    expect(astc).toBeLessThan(rgba8 / 3);
  });
  it('ETC1 is smallest for mobile', () => {
    const etc1 = estimateKTX2Size(512, 512, 'etc1');
    const astc = estimateKTX2Size(512, 512, 'astc');
    expect(etc1).toBeLessThanOrEqual(astc);
  });
});

describe('network compression', () => {
  it('brotli beats gzip', () => {
    const orig = 1000000;
    expect(estimateNetworkCompression(orig, 'brotli').compressedSize)
      .toBeLessThan(estimateNetworkCompression(orig, 'gzip').compressedSize);
  });
  it('none = original', () => {
    expect(estimateNetworkCompression(1000, 'none').compressedSize).toBe(1000);
  });
});

describe('total asset size', () => {
  it('calculates total savings', () => {
    const result = totalAssetSize(
      [{ original: 10e6, compressed: 1.5e6 }],
      [{ original: 20e6, compressed: 5e6 }],
    );
    expect(result.original).toBe(30e6);
    expect(result.compressed).toBe(6.5e6);
    expect(result.savings).toBeCloseTo(1 - 6.5 / 30, 2);
  });
});

describe('recommendations', () => {
  it('recommends draco for geometry', () => {
    expect(recommendCompression('geometry', 'desktop').method).toContain('draco');
  });
  it('recommends KTX2 for textures', () => {
    expect(recommendCompression('texture', 'mobile').method).toContain('KTX2');
  });
  it('recommends brotli for code', () => {
    expect(recommendCompression('code', 'desktop').method).toBe('brotli');
  });
});

describe('streaming', () => {
  it('calculates bytes per second', () => {
    expect(streamingBudget(10)).toBeCloseTo(10 * 1024 * 1024 / 8);
  });
});
