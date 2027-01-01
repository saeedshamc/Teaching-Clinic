import { describe, it, expect } from 'vitest';
import {
  WEBGPU_MATURITY, BROWSER_SUPPORT, THREE_TIMELINE,
  getFeaturesByMaturity, getBrowserSupport, canUseWebGPU,
  isDeprecated, getAlternative, MIGRATION_CHECKLIST,
} from './maturity';

describe('stable vs experimental', () => {
  it('has features in all maturity stages', () => {
    expect(getFeaturesByMaturity('stable').length).toBeGreaterThan(0);
    expect(getFeaturesByMaturity('experimental').length).toBeGreaterThan(0);
    expect(getFeaturesByMaturity('deprecated').length).toBeGreaterThan(0);
    expect(getFeaturesByMaturity('removed').length).toBeGreaterThan(0);
  });

  it('WebGPU API is stable', () => {
    const f = WEBGPU_MATURITY.find(f => f.name === 'WebGPU API');
    expect(f?.maturity).toBe('stable');
  });

  it('ray-tracing is experimental', () => {
    const f = WEBGPU_MATURITY.find(f => f.name === 'ray-tracing');
    expect(f?.maturity).toBe('experimental');
  });

  it('sRGBEncoding is removed', () => {
    const f = WEBGPU_MATURITY.find(f => f.name === 'sRGBEncoding');
    expect(f?.maturity).toBe('removed');
    expect(getAlternative('sRGBEncoding')).toContain('outputColorSpace');
  });

  it('isDeprecated works', () => {
    expect(isDeprecated('WebGLRenderer')).toBe(true);
    expect(isDeprecated('TSL (Three.js Shading Language)')).toBe(false);
    expect(isDeprecated('nonexistent')).toBe(false);
  });

  it('browser support matrix covers major browsers', () => {
    expect(BROWSER_SUPPORT.length).toBeGreaterThanOrEqual(5);
    expect(getBrowserSupport('chrome')?.webgpu).toBe('113+');
    expect(getBrowserSupport('firefox')?.webgpu).toBe('141+');
  });

  it('canUseWebGPU returns false for Samsung Internet', () => {
    expect(canUseWebGPU('Samsung Internet')).toBe(false);
    expect(canUseWebGPU('Chrome')).toBe(true);
  });

  it('three.js timeline has breaking changes', () => {
    const breaking = THREE_TIMELINE.filter(t => t.impact === 'breaking');
    expect(breaking.length).toBeGreaterThan(0);
    expect(breaking.some(t => t.change.includes('sRGBEncoding'))).toBe(true);
  });

  it('WebGPURenderer became stable in r170', () => {
    const milestone = THREE_TIMELINE.find(t => t.version === 'r170');
    expect(milestone?.change).toContain('fully stable');
  });

  it('migration checklist is comprehensive', () => {
    expect(MIGRATION_CHECKLIST.length).toBeGreaterThanOrEqual(8);
    expect(MIGRATION_CHECKLIST.some(c => c.includes('WebGPURenderer'))).toBe(true);
    expect(MIGRATION_CHECKLIST.some(c => c.includes('TSL'))).toBe(true);
  });

  it('experimental features have alternatives', () => {
    const experimental = getFeaturesByMaturity('experimental');
    for (const f of experimental) {
      expect(f.alternative).toBeDefined();
    }
  });
});
