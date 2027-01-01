import { describe, it, expect } from 'vitest';
import { generateHeightmap, pseudoNoise, fractalNoise, heightmapToVertices, createTerrainMesh, latLonToMercator, terrainColor, findPath } from './terrain.js';

describe('heightmap generation', () => {
  it('generates correct dimensions', () => {
    const hm = generateHeightmap(10, 8, () => 0.5);
    expect(hm.width).toBe(10);
    expect(hm.height).toBe(8);
    expect(hm.data).toHaveLength(80);
  });
  it('applies function to each point', () => {
    const hm = generateHeightmap(4, 4, (x, y) => x + y);
    expect(hm.data[0]).toBe(0); // x=0,y=0
    expect(hm.data[1]).toBeCloseTo(0.25); // x=0.25,y=0
  });
});

describe('noise', () => {
  it('pseudoNoise returns 0-1', () => {
    for (let i = 0; i < 100; i++) {
      const n = pseudoNoise(i * 0.1, i * 0.2);
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });
  it('fractalNoise combines octaves', () => {
    const n = fractalNoise(0.5, 0.5, 4);
    expect(n).toBeGreaterThanOrEqual(0);
    expect(n).toBeLessThanOrEqual(1);
  });
  it('different seeds give different results', () => {
    const a = fractalNoise(0.5, 0.5, 4, 0);
    const b = fractalNoise(0.5, 0.5, 4, 1);
    expect(a).not.toBe(b);
  });
});

describe('terrain mesh', () => {
  it('generates vertices', () => {
    const hm = generateHeightmap(5, 5, () => 0.5);
    const verts = heightmapToVertices(hm);
    expect(verts).toHaveLength(25);
  });
  it('creates mesh with indices', () => {
    const hm = generateHeightmap(4, 4, () => 0.5);
    const mesh = createTerrainMesh(hm);
    expect(mesh.vertices).toHaveLength(16 * 3); // 16 verts * 3 coords
    expect(mesh.indices.length).toBeGreaterThan(0);
    expect(mesh.normals).toHaveLength(16 * 3);
  });
});

describe('map projection', () => {
  it('converts lat/lon to mercator', () => {
    const m = latLonToMercator(0, 0);
    expect(m.x).toBeCloseTo(0.5);
    expect(m.y).toBeCloseTo(0.5);
  });
  it('north pole maps to top', () => {
    const m = latLonToMercator(85, 0);
    expect(m.y).toBeLessThan(0.5);
  });
});

describe('terrain coloring', () => {
  it('low height = green', () => {
    expect(terrainColor(0.1)).toContain('2d5a27');
  });
  it('high height = white', () => {
    expect(terrainColor(0.9)).toContain('ffffff');
  });
});

describe('path finding', () => {
  it('generates path from start to end', () => {
    const path = findPath({ x: 0, z: 0 }, { x: 10, z: 10 }, () => 0);
    expect(path).toHaveLength(21);
    expect(path[0]).toEqual({ x: 0, z: 0 });
    expect(path[20]).toEqual({ x: 10, z: 10 });
  });
});
