// CI/CD & Monitoring — pipeline stages, deployment strategies, metrics.

export interface PipelineStage {
  name: string;
  commands: string[];
  optional?: boolean;
}

export interface DeploymentConfig {
  environment: 'staging' | 'production';
  strategy: 'rolling' | 'blue-green' | 'canary';
  healthCheckUrl: string;
  rollbackOnFailure: boolean;
}

// Standard CI/CD pipeline for 3D web project
export const PIPELINE_STAGES: PipelineStage[] = [
  {
    name: 'install',
    commands: ['npm ci'],
  },
  {
    name: 'lint',
    commands: ['npm run lint'],
  },
  {
    name: 'typecheck',
    commands: ['npm run typecheck'],
  },
  {
    name: 'test',
    commands: ['npm run test', 'npm run test:e2e'],
  },
  {
    name: 'build',
    commands: ['npm run build'],
  },
  {
    name: 'analyze',
    commands: ['npm run analyze', 'npm run size-check'],
    optional: true,
  },
  {
    name: 'deploy',
    commands: ['npm run deploy:staging', 'npm run deploy:production'],
  },
];

// GitHub Actions workflow template
export const GITHUB_ACTIONS_WORKFLOW = `
name: CI/CD
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run build
      - run: npm run size-check

  deploy-staging:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run build
      - run: npm run deploy:staging

  deploy-production:
    needs: deploy-staging
    if: github.ref == 'refs/heads/main'
    environment: production
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run build
      - run: npm run deploy:production
`;

// Deployment strategies
export function getDeploymentStrategy(config: DeploymentConfig): string {
  switch (config.strategy) {
    case 'rolling':
      return 'Update instances gradually — zero downtime, gradual rollout';
    case 'blue-green':
      return 'Deploy to idle environment, switch traffic instantly — instant rollback';
    case 'canary':
      return 'Deploy to small % of traffic, monitor, then full rollout — safest';
  }
}

// Health check
export interface HealthCheckResult {
  status: 'healthy' | 'degraded' | 'unhealthy';
  responseTime: number;
  error?: string;
}

export async function healthCheck(url: string, timeout = 5000): Promise<HealthCheckResult> {
  const start = Date.now();
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
    const responseTime = Date.now() - start;
    if (response.ok) {
      return { status: 'healthy', responseTime };
    }
    return { status: 'degraded', responseTime, error: `HTTP ${response.status}` };
  } catch (err) {
    return { status: 'unhealthy', responseTime: Date.now() - start, error: String(err) };
  }
}

// Monitoring metrics for 3D apps
export interface Metrics {
  fps: number;
  frameTime: number;
  drawCalls: number;
  triangles: number;
  memoryUsage: number;
  loadTime: number;
  errorRate: number;
}

export function evaluateMetrics(metrics: Metrics): { healthy: boolean; issues: string[] } {
  const issues: string[] = [];
  if (metrics.fps < 30) issues.push(`Low FPS: ${metrics.fps}`);
  if (metrics.frameTime > 33) issues.push(`High frame time: ${metrics.frameTime}ms`);
  if (metrics.drawCalls > 200) issues.push(`High draw calls: ${metrics.drawCalls}`);
  if (metrics.triangles > 1000000) issues.push(`High triangle count: ${metrics.triangles}`);
  if (metrics.memoryUsage > 500) issues.push(`High memory: ${metrics.memoryUsage}MB`);
  if (metrics.loadTime > 3000) issues.push(`Slow load: ${metrics.loadTime}ms`);
  if (metrics.errorRate > 0.01) issues.push(`High error rate: ${(metrics.errorRate * 100).toFixed(1)}%`);
  return { healthy: issues.length === 0, issues };
}

// Alert thresholds
export const ALERT_THRESHOLDS = {
  fps: { warning: 45, critical: 30 },
  frameTime: { warning: 22, critical: 33 },
  drawCalls: { warning: 150, critical: 300 },
  memoryMB: { warning: 300, critical: 500 },
  loadTimeMs: { warning: 2000, critical: 4000 },
};

// Rollback decision
export function shouldRollback(healthCheck: HealthCheckResult, errorRate: number): boolean {
  return healthCheck.status === 'unhealthy' || errorRate > 0.05;
}
