# جلسهٔ ۱۴۵ — CI/CD & Monitoring

## اهداف

- CI/CD pipeline stages.
- Deployment strategies (rolling, blue-green, canary).
- Health checks و rollback.
- Monitoring metrics برای 3D apps.
- Alert thresholds.

## پیش‌نیاز

جلسهٔ ۱۴۴ (cdn-caching-compression)

## مدت

۱ ساعت

## تئوری

### Pipeline Stages

```
install → lint → typecheck → test → build → analyze → deploy
```

هر stage باید pass شود قبل از بعدی.

### Deployment Strategies

| Strategy | Downtime | Risk | Rollback |
|---|---|---|---|
| **Rolling** | Zero | Medium | Slow |
| **Blue-Green** | Zero | Low | Instant |
| **Canary** | Zero | Lowest | Gradual |

### Health Checks

```ts
const result = await healthCheck('https://app.com/health');
// → { status: 'healthy', responseTime: 100 }
```

### Monitoring Metrics

| Metric | Healthy | Warning | Critical |
|---|---|---|---|
| FPS | > 45 | 30-45 | < 30 |
| Frame time | < 22ms | 22-33ms | > 33ms |
| Draw calls | < 150 | 150-300 | > 300 |
| Memory | < 300MB | 300-500MB | > 500MB |
| Load time | < 2s | 2-4s | > 4s |

### Rollback

```ts
if (shouldRollback(healthCheck, errorRate)) {
  // Rollback to previous version
}
```

## کد مهم

```ts
// Evaluate metrics
const result = evaluateMetrics({
  fps: 60, frameTime: 16, drawCalls: 50, ...
});

// Check rollback
if (shouldRollback(health, errorRate)) rollback();
```

## اشتباهات رایج

- ❌ No health check → deploy broken code.
- ❌ No rollback → stuck with bugs.
- ❌ No monitoring → don't know if broken.
- ❌ Manual deploy → human error.
- ❌ No staging → test in production.

## Design Notes

- Automate everything.
- Monitor continuously.
- Rollback fast.
- Canary = safest.
- Metrics = truth.

## جمع‌بندی

- Pipeline = automated quality gates.
- Strategies = zero downtime.
- Health = verify deployment.
- Metrics = performance monitoring.
- Rollback = safety net.

## جلسهٔ بعد

فاز ۱۲ — Capstone Projects (جلسات ۱۴۶–۱۵۰).

## لینک‌ها

- جلسهٔ ۱۴۴ — cdn-caching-compression
- جلسهٔ ۱۴۶ — capstone-scroll-landing
- جلسهٔ ۱۴۵ — این جلسه
