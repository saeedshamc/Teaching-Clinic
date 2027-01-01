import { describe, it, expect } from 'vitest';
import { PIPELINE_STAGES, getDeploymentStrategy, evaluateMetrics, shouldRollback, ALERT_THRESHOLDS, type DeploymentConfig, type Metrics, type HealthCheckResult } from './cicd.js';

describe('pipeline stages', () => {
  it('has all required stages', () => {
    const names = PIPELINE_STAGES.map(s => s.name);
    expect(names).toContain('install');
    expect(names).toContain('lint');
    expect(names).toContain('test');
    expect(names).toContain('build');
    expect(names).toContain('deploy');
  });
});

describe('deployment strategies', () => {
  it('describes rolling strategy', () => {
    const config: DeploymentConfig = { environment: 'production', strategy: 'rolling', healthCheckUrl: '/health', rollbackOnFailure: true };
    expect(getDeploymentStrategy(config)).toContain('gradually');
  });
  it('describes blue-green strategy', () => {
    const config: DeploymentConfig = { environment: 'production', strategy: 'blue-green', healthCheckUrl: '/health', rollbackOnFailure: true };
    expect(getDeploymentStrategy(config)).toContain('switch');
  });
  it('describes canary strategy', () => {
    const config: DeploymentConfig = { environment: 'production', strategy: 'canary', healthCheckUrl: '/health', rollbackOnFailure: true };
    expect(getDeploymentStrategy(config)).toContain('small');
  });
});

describe('metrics evaluation', () => {
  const goodMetrics: Metrics = {
    fps: 60, frameTime: 16, drawCalls: 50, triangles: 50000,
    memoryUsage: 200, loadTime: 1500, errorRate: 0.001,
  };
  it('passes for healthy metrics', () => {
    const result = evaluateMetrics(goodMetrics);
    expect(result.healthy).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
  it('warns for low FPS', () => {
    const result = evaluateMetrics({ ...goodMetrics, fps: 20 });
    expect(result.healthy).toBe(false);
    expect(result.issues.some(i => i.includes('FPS'))).toBe(true);
  });
  it('warns for high draw calls', () => {
    const result = evaluateMetrics({ ...goodMetrics, drawCalls: 500 });
    expect(result.issues.some(i => i.includes('draw calls'))).toBe(true);
  });
  it('warns for slow load', () => {
    const result = evaluateMetrics({ ...goodMetrics, loadTime: 5000 });
    expect(result.issues.some(i => i.includes('load'))).toBe(true);
  });
});

describe('rollback', () => {
  it('rolls back on unhealthy', () => {
    const health: HealthCheckResult = { status: 'unhealthy', responseTime: 5000, error: 'timeout' };
    expect(shouldRollback(health, 0)).toBe(true);
  });
  it('rolls back on high error rate', () => {
    const health: HealthCheckResult = { status: 'healthy', responseTime: 100 };
    expect(shouldRollback(health, 0.1)).toBe(true);
  });
  it('does not rollback when healthy', () => {
    const health: HealthCheckResult = { status: 'healthy', responseTime: 100 };
    expect(shouldRollback(health, 0.001)).toBe(false);
  });
});

describe('alert thresholds', () => {
  it('has thresholds for all metrics', () => {
    expect(ALERT_THRESHOLDS.fps.warning).toBe(45);
    expect(ALERT_THRESHOLDS.frameTime.critical).toBe(33);
    expect(ALERT_THRESHOLDS.memoryMB.critical).toBe(500);
  });
});
