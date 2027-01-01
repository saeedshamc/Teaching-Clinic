# راه‌حل تمرین‌های جلسهٔ ۱۴۵

## ۱. Pipeline stages

```ts
PIPELINE_STAGES.length === 7; // install, lint, typecheck, test, build, analyze, deploy
```

## ۲. Deployment strategy

```ts
getDeploymentStrategy({ strategy: 'rolling', ... }) // contains 'gradually'
getDeploymentStrategy({ strategy: 'blue-green', ... }) // contains 'switch'
getDeploymentStrategy({ strategy: 'canary', ... }) // contains 'small'
```

## ۳. Metrics evaluation

```ts
const metrics = { fps: 20, frameTime: 50, drawCalls: 500, ... };
evaluateMetrics(metrics).healthy === false;
evaluateMetrics(metrics).issues.length > 0;
```

## ۴. Rollback

```ts
const health = { status: 'unhealthy', responseTime: 5000 };
shouldRollback(health, 0) === true;
shouldRollback({ status: 'healthy', responseTime: 100 }, 0.001) === false;
```

## ۵. Alert thresholds

```ts
ALERT_THRESHOLDS.fps.warning === 45;
ALERT_THRESHOLDS.frameTime.critical === 33;
ALERT_THRESHOLDS.memoryMB.critical === 500;
```

## ۶. GitHub Actions

```ts
GITHUB_ACTIONS_WORKFLOW.includes('npm ci');
GITHUB_ACTIONS_WORKFLOW.includes('npm run build');
GITHUB_ACTIONS_WORKFLOW.includes('deploy-production');
```

## ۷. Monitoring dashboard

```ts
// Real-time metrics display
setInterval(() => {
  const metrics = collectMetrics();
  updateDashboard(metrics);
}, 1000);
```

## ۸. Auto-scaling

```ts
function autoScale(metrics: Metrics): 'scale-up' | 'scale-down' | 'maintain' {
  if (metrics.fps < 30 || metrics.memoryUsage > 400) return 'scale-up';
  if (metrics.fps > 55 && metrics.memoryUsage < 200) return 'scale-down';
  return 'maintain';
}
```
