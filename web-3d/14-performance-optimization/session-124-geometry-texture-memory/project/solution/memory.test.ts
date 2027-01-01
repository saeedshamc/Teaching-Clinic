import { describe, it, expect } from 'vitest';
import { geometryBytes, textureBytes, totalMemory, checkMemoryBudget, largestTextures, highestPoly, pbrTextureMemory, recommendTextureFormat, type GeometryInfo, type TextureInfo } from './memory.js';

const boxGeometry: GeometryInfo = {
  name: 'box',
  vertexCount: 24,
  indexCount: 36,
  attributes: [
    { name: 'position', itemSize: 3 },
    { name: 'normal', itemSize: 3 },
    { name: 'uv', itemSize: 2 },
  ],
};

const sphereGeometry: GeometryInfo = {
  name: 'sphere',
  vertexCount: 1000,
  indexCount: 3000,
  attributes: [
    { name: 'position', itemSize: 3 },
    { name: 'normal', itemSize: 3 },
    { name: 'uv', itemSize: 2 },
  ],
};

describe('geometry memory', () => {
  it('calculates box geometry bytes', () => {
    // 24 verts * 8 floats * 4 bytes + 36 indices * 2 bytes
    expect(geometryBytes(boxGeometry)).toBe(24 * 8 * 4 + 36 * 2);
  });
  it('larger geometry = more bytes', () => {
    expect(geometryBytes(sphereGeometry)).toBeGreaterThan(geometryBytes(boxGeometry));
  });
});

describe('texture memory', () => {
  it('rgba8 1024x1024 = 4MB', () => {
    const tex: TextureInfo = { name: 'albedo', width: 1024, height: 1024, format: 'rgba8', mipmaps: false };
    expect(textureBytes(tex)).toBe(1024 * 1024 * 4);
  });
  it('mipmaps add ~33%', () => {
    const tex: TextureInfo = { name: 'albedo', width: 1024, height: 1024, format: 'rgba8', mipmaps: true };
    expect(textureBytes(tex) / (1024 * 1024 * 4)).toBeCloseTo(4 / 3, 1);
  });
  it('compressed format is smaller', () => {
    const uncompressed: TextureInfo = { name: 'a', width: 1024, height: 1024, format: 'rgba8', mipmaps: false };
    const compressed: TextureInfo = { name: 'a', width: 1024, height: 1024, format: 'astc', mipmaps: false };
    expect(textureBytes(compressed)).toBeLessThan(textureBytes(uncompressed));
  });
});

describe('total memory', () => {
  it('sums geometry and textures', () => {
    const tex: TextureInfo = { name: 't', width: 512, height: 512, format: 'rgba8', mipmaps: false };
    const mem = totalMemory([boxGeometry], [tex]);
    expect(mem.total).toBe(geometryBytes(boxGeometry) + textureBytes(tex));
  });
});

describe('budget check', () => {
  it('passes when under budget', () => {
    const mem = { geometry: 1000, textures: 1000, total: 2000 };
    const budget = { geometry: 2000, textures: 2000, total: 4000 };
    expect(checkMemoryBudget(mem, budget).passed).toBe(true);
  });
  it('fails when over budget', () => {
    const mem = { geometry: 5000, textures: 1000, total: 6000 };
    const budget = { geometry: 2000, textures: 2000, total: 4000 };
    const result = checkMemoryBudget(mem, budget);
    expect(result.passed).toBe(false);
    expect(result.over).toContain('geometry');
    expect(result.over).toContain('total');
  });
});

describe('analysis helpers', () => {
  it('finds largest textures', () => {
    const textures: TextureInfo[] = [
      { name: 'small', width: 256, height: 256, format: 'rgba8', mipmaps: false },
      { name: 'large', width: 2048, height: 2048, format: 'rgba8', mipmaps: false },
      { name: 'medium', width: 512, height: 512, format: 'rgba8', mipmaps: false },
    ];
    const top = largestTextures(textures, 2);
    expect(top[0].name).toBe('large');
    expect(top[1].name).toBe('medium');
  });
  it('finds highest-poly geometry', () => {
    expect(highestPoly([boxGeometry, sphereGeometry])?.name).toBe('sphere');
  });
  it('calculates PBR texture memory', () => {
    const tex: TextureInfo = { name: 'pbr', width: 1024, height: 1024, format: 'rgba8', mipmaps: true };
    const mem = pbrTextureMemory(tex, tex, tex);
    expect(mem).toBeCloseTo(textureBytes(tex) * 3, 0);
  });
  it('recommends compression for mobile', () => {
    const large: TextureInfo = { name: 'big', width: 2048, height: 2048, format: 'rgba8', mipmaps: false };
    expect(recommendTextureFormat(large, 'mobile')).toBe('astc');
  });
});
