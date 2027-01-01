# راه‌حل تمرین‌های جلسهٔ ۱۲۱

## ۱. Budget check

```ts
const budget = {
  ...DEFAULT_BUDGET,
  maxBundleSizeKB: 600, // larger site
  maxDrawCalls: 150,   // more complex scene
};
```

## ۲. Metrics collection

```ts
const metrics: Metrics = {
  bundleSizeKB: 450,
  assetSizeMB: 8,
  loadTimeMs: 2000,
  drawCalls: 85,
  triangles: 300000,
  fps: 60,
  frameTimeMs: 16,
  gpuTextureMB: 80,
  geometryMB: 40,
  totalMemoryMB: 150,
  requests: 15,
  latencyMs: 150,
};
```

## ۳. Violation detection

```ts
checkBudget(goodMetrics) → [] // no violations
checkBudget({...goodMetrics, drawCalls: 300}) → [{metric: 'drawCalls', severity: 'critical'}]
```

## ۴. Tier selection

```ts
getBudgetForDevice('low-end').maxDrawCalls === 50
getBudgetForDevice('mid-range').maxDrawCalls === 100
getBudgetForDevice('high-end').maxDrawCalls === 200
```

## ۵. CI integration

```bash
# package.json
"scripts": {
  "perf-check": "tsx scripts/perf-check.ts"
}
# scripts/perf-check.ts
const result = enforceBudget(metrics);
if (!result.passed) process.exit(1);
```

## ۶. Auto-budget

```ts
function getBudgetForDevice(caps: GPUCapabilities): PerformanceBudget {
  if (caps.maxTextureSize < 4096) return BUDGET_TIERS['low-end'];
  if (caps.maxTextureSize < 8192) return BUDGET_TIERS['mid-range'];
  return BUDGET_TIERS['high-end'];
}
```

## ۷. Budget dashboard

```tsx
// For each metric, show gauge:
// - Current value
// - Limit
// - Color: green (ok), yellow (warning), red (critical)
```

## ۸. Historical tracking

```ts
class PerformanceHistory {
  private history: { date: Date; score: number }[] = [];
  add(date: Date, score: number) { this.history.push({ date, score }); }
  trend(): 'improving' | 'stable' | 'degrading' {
    // Compare last 7 days vs previous 7 days
  }
}
```
