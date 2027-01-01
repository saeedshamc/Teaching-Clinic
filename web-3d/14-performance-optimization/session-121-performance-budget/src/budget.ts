// Performance budget — define, measure, enforce limits for 3D web.

export interface PerformanceBudget {
  // Bundle & loading
  maxBundleSizeKB: number;        // JS bundle size
  maxAssetSizeMB: number;         // Total 3D assets
  maxLoadTimeMs: number;          // Time to interactive
  
  // Rendering
  maxDrawCalls: number;           // Per frame
  maxTriangles: number;           // Per frame
  minFPS: number;                 // Target frame rate
  maxFrameTimeMs: number;         // 1000/fps
  
  // Memory
  maxGPUTextureMB: number;        // GPU texture memory
  maxGeometryMB: number;          // Geometry memory
  maxTotalMemoryMB: number;       // Total page memory
  
  // Network
  maxRequests: number;            // HTTP requests for 3D
  maxLatencyMs: number;           // API latency budget
}

export const DEFAULT_BUDGET: PerformanceBudget = {
  maxBundleSizeKB: 500,
  maxAssetSizeMB: 10,
  maxLoadTimeMs: 3000,
  maxDrawCalls: 100,
  maxTriangles: 500000,
  minFPS: 60,
  maxFrameTimeMs: 16.67,
  maxGPUTextureMB: 100,
  maxGeometryMB: 50,
  maxTotalMemoryMB: 200,
  maxRequests: 20,
  maxLatencyMs: 200,
};

// --- Budget tiers ---

export const BUDGET_TIERS: Record<'low-end' | 'mid-range' | 'high-end', PerformanceBudget> = {
  'low-end': {
    ...DEFAULT_BUDGET,
    maxBundleSizeKB: 300,
    maxAssetSizeMB: 5,
    maxLoadTimeMs: 5000,
    maxDrawCalls: 50,
    maxTriangles: 200000,
    minFPS: 30,
    maxFrameTimeMs: 33.33,
    maxGPUTextureMB: 50,
    maxTotalMemoryMB: 100,
  },
  'mid-range': DEFAULT_BUDGET,
  'high-end': {
    ...DEFAULT_BUDGET,
    maxBundleSizeKB: 800,
    maxAssetSizeMB: 20,
    maxLoadTimeMs: 2000,
    maxDrawCalls: 200,
    maxTriangles: 1000000,
    minFPS: 60,
    maxGPUTextureMB: 200,
    maxTotalMemoryMB: 400,
  },
};

// --- Measurement ---

export interface Metrics {
  bundleSizeKB: number;
  assetSizeMB: number;
  loadTimeMs: number;
  drawCalls: number;
  triangles: number;
  fps: number;
  frameTimeMs: number;
  gpuTextureMB: number;
  geometryMB: number;
  totalMemoryMB: number;
  requests: number;
  latencyMs: number;
}

export interface BudgetViolation {
  metric: string;
  actual: number;
  limit: number;
  severity: 'critical' | 'warning';
}

// Check metrics against budget.
export function checkBudget(metrics: Metrics, budget: PerformanceBudget = DEFAULT_BUDGET): BudgetViolation[] {
  const violations: BudgetViolation[] = [];
  
  const checks: [keyof Metrics, keyof PerformanceBudget, number][] = [
    ['bundleSizeKB', 'maxBundleSizeKB', 1.5],  // 50% over = critical
    ['assetSizeMB', 'maxAssetSizeMB', 1.5],
    ['loadTimeMs', 'maxLoadTimeMs', 2.0],
    ['drawCalls', 'maxDrawCalls', 2.0],
    ['triangles', 'maxTriangles', 2.0],
    ['fps', 'minFPS', 0.5],  // below 50% of target = critical
    ['frameTimeMs', 'maxFrameTimeMs', 2.0],
    ['gpuTextureMB', 'maxGPUTextureMB', 1.5],
    ['geometryMB', 'maxGeometryMB', 1.5],
    ['totalMemoryMB', 'maxTotalMemoryMB', 1.5],
    ['requests', 'maxRequests', 2.0],
    ['latencyMs', 'maxLatencyMs', 3.0],
  ];
  
  for (const [metric, budgetKey, criticalRatio] of checks) {
    const actual = metrics[metric];
    const limit = budget[budgetKey];
    
    // For FPS, lower is worse; for others, higher is worse
    const isWorse = metric === 'fps' ? actual < limit : actual > limit;
    
    if (isWorse) {
      const ratio = metric === 'fps' ? limit / actual : actual / limit;
      violations.push({
        metric,
        actual,
        limit,
        severity: ratio >= criticalRatio ? 'critical' : 'warning',
      });
    }
  }
  
  return violations;
}

// --- Budget enforcement in CI ---

export function enforceBudget(metrics: Metrics, budget: PerformanceBudget = DEFAULT_BUDGET): {
  passed: boolean;
  violations: BudgetViolation[];
  report: string;
} {
  const violations = checkBudget(metrics, budget);
  const critical = violations.filter(v => v.severity === 'critical');
  
  const report = violations.length === 0
    ? '✅ All performance budgets met'
    : `❌ ${violations.length} budget violations (${critical.length} critical)\n` +
      violations.map(v => `  ${v.severity}: ${v.metric} = ${v.actual} (limit: ${v.limit})`).join('\n');
  
  return {
    passed: critical.length === 0, // warnings don't fail
    violations,
    report,
  };
}

// --- Auto-budget from device ---

export function getBudgetForDevice(deviceTier: 'low-end' | 'mid-range' | 'high-end'): PerformanceBudget {
  return BUDGET_TIERS[deviceTier];
}

// --- Performance score ---

export function calculatePerformanceScore(metrics: Metrics, budget: PerformanceBudget = DEFAULT_BUDGET): number {
  const violations = checkBudget(metrics, budget);
  const criticalCount = violations.filter(v => v.severity === 'critical').length;
  const warningCount = violations.length - criticalCount;
  
  // Score: 100 - (critical * 20) - (warning * 5)
  return Math.max(0, 100 - criticalCount * 20 - warningCount * 5);
}
