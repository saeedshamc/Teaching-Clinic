import { describe, it, expect } from 'vitest';
import {
  analyzeDrawCalls, findInstancingOpportunities, recommendBatching,
  checkDrawCallBudget, estimateFrameTime,
  type DrawCall,
} from './drawcalls';

const sampleCalls: DrawCall[] = [
  { objectId: 'tree1', geometry: 'tree', material: 'bark', triangles: 1000 },
  { objectId: 'tree2', geometry: 'tree', material: 'bark', triangles: 1000 },
  { objectId: 'tree3', geometry: 'tree', material: 'bark', triangles: 1000 },
  { objectId: 'tree4', geometry: 'tree', material: 'bark', triangles: 1000 },
  { objectId: 'rock1', geometry: 'rock', material: 'stone', triangles: 500 },
  { objectId: 'rock2', geometry: 'rock', material: 'stone', triangles: 500 },
  { objectId: 'house', geometry: 'house', material: 'wood', triangles: 5000 },
];

describe('draw calls & instancing', () => {
  it('analyzeDrawCalls counts correctly', () => {
    const stats = analyzeDrawCalls(sampleCalls);
    expect(stats.totalDrawCalls).toBe(7);
    expect(stats.totalTriangles).toBe(10000);
    expect(stats.uniqueGeometries).toBe(3);
    expect(stats.uniqueMaterials).toBe(3);
  });

  it('findInstancingOpportunities finds repeated geometry', () => {
    const opportunities = findInstancingOpportunities(sampleCalls);
    expect(opportunities.length).toBeGreaterThan(0);
    const treeOpp = opportunities.find(o => o.geometry === 'tree');
    expect(treeOpp?.count).toBe(4);
    expect(treeOpp?.potentialSavings).toBe(3);
  });

  it('recommendBatching suggests instancing', () => {
    const results = recommendBatching(sampleCalls);
    const instancing = results.find(r => r.strategy === 'instancing');
    expect(instancing).toBeDefined();
    expect(instancing?.savings).toBeGreaterThan(0);
  });

  it('checkDrawCallBudget passes for small scenes', () => {
    const result = checkDrawCallBudget(sampleCalls, 10);
    expect(result.passed).toBe(true);
    expect(result.current).toBe(7);
  });

  it('checkDrawCallBudget fails for large scenes', () => {
    const manyCalls = Array.from({ length: 150 }, (_, i) => ({
      objectId: `obj${i}`,
      geometry: `geo${i}`,
      material: `mat${i}`,
      triangles: 100,
    }));
    const result = checkDrawCallBudget(manyCalls, 100);
    expect(result.passed).toBe(false);
    expect(result.excess).toBe(50);
    expect(result.suggestions.length).toBeGreaterThan(0);
  });

  it('estimateFrameTime calculates bottleneck', () => {
    const result = estimateFrameTime(100, 1000);
    expect(result.estimatedMs).toBeGreaterThan(0);
    expect(['cpu', 'gpu']).toContain(result.bottleneck);
  });

  it('high draw calls = cpu bottleneck', () => {
    const result = estimateFrameTime(500, 10); // many calls, few tris
    expect(result.bottleneck).toBe('cpu');
  });

  it('high triangles = gpu bottleneck', () => {
    const result = estimateFrameTime(10, 100000);
    expect(result.bottleneck).toBe('gpu');
  });

  it('instancing saves draw calls', () => {
    // 10 trees with same geometry+material
    const trees = Array.from({ length: 10 }, (_, i) => ({
      objectId: `tree${i}`,
      geometry: 'tree',
      material: 'bark',
      triangles: 1000,
    }));
    const opportunities = findInstancingOpportunities(trees);
    expect(opportunities[0].potentialSavings).toBe(9);
  });
});
