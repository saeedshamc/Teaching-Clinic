import { describe, it, expect } from 'vitest';
import {
  DEFAULT_BUDGET, BUDGET_TIERS, checkBudget, enforceBudget,
  getBudgetForDevice, calculatePerformanceScore,
  type Metrics,
} from './budget';

const goodMetrics: Metrics = {
  bundleSizeKB: 400,
  assetSizeMB: 8,
  loadTimeMs: 2000,
  drawCalls: 80,
  triangles: 300000,
  fps: 60,
  frameTimeMs: 16,
  gpuTextureMB: 80,
  geometryMB: 40,
  totalMemoryMB: 150,
  requests: 15,
  latencyMs: 150,
};

describe('performance budget', () => {
  it('default budget has reasonable limits', () => {
    expect(DEFAULT_BUDGET.maxDrawCalls).toBe(100);
    expect(DEFAULT_BUDGET.minFPS).toBe(60);
    expect(DEFAULT_BUDGET.maxBundleSizeKB).toBe(500);
  });

  it('budget tiers scale correctly', () => {
    expect(BUDGET_TIERS['low-end'].maxDrawCalls).toBeLessThan(BUDGET_TIERS['mid-range'].maxDrawCalls);
    expect(BUDGET_TIERS['high-end'].maxDrawCalls).toBeGreaterThan(BUDGET_TIERS['mid-range'].maxDrawCalls);
  });

  it('good metrics pass budget', () => {
    const result = enforceBudget(goodMetrics);
    expect(result.passed).toBe(true);
    expect(result.violations).toHaveLength(0);
  });

  it('excessive draw calls fail', () => {
    const bad = { ...goodMetrics, drawCalls: 300 };
    const result = enforceBudget(bad);
    expect(result.passed).toBe(false);
    expect(result.violations.some(v => v.metric === 'drawCalls')).toBe(true);
  });

  it('low fps fails', () => {
    const bad = { ...goodMetrics, fps: 20 };
    const result = enforceBudget(bad);
    expect(result.passed).toBe(false);
    expect(result.violations.some(v => v.metric === 'fps' && v.severity === 'critical')).toBe(true);
  });

  it('bundle size warning vs critical', () => {
    const warning = { ...goodMetrics, bundleSizeKB: 600 }; // 20% over
    const critical = { ...goodMetrics, bundleSizeKB: 900 }; // 80% over
    
    const wResult = enforceBudget(warning);
    const cResult = enforceBudget(critical);
    
    expect(wResult.violations[0]?.severity).toBe('warning');
    expect(cResult.violations[0]?.severity).toBe('critical');
    expect(wResult.passed).toBe(true); // warning doesn't fail
    expect(cResult.passed).toBe(false); // critical fails
  });

  it('getBudgetForDevice returns correct tier', () => {
    expect(getBudgetForDevice('low-end').maxDrawCalls).toBe(50);
    expect(getBudgetForDevice('mid-range').maxDrawCalls).toBe(100);
    expect(getBudgetForDevice('high-end').maxDrawCalls).toBe(200);
  });

  it('performance score calculates correctly', () => {
    const perfect = calculatePerformanceScore(goodMetrics);
    expect(perfect).toBe(100);
    
    const bad = calculatePerformanceScore({ ...goodMetrics, drawCalls: 300, fps: 20 });
    expect(bad).toBeLessThan(100);
    expect(bad).toBeGreaterThanOrEqual(0);
  });

  it('multiple violations reported', () => {
    const bad = { ...goodMetrics, drawCalls: 300, triangles: 1000000, fps: 15 };
    const result = enforceBudget(bad);
    expect(result.violations.length).toBeGreaterThanOrEqual(3);
  });
});
