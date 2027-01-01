import { describe, it, expect } from 'vitest';
import { validateConfig, generateBudgetReport, generateSEOChecklist, generateA11yChecklist, generateDeployChecklist, getEnabledFeatures, generateRoutes, type SiteConfig } from './capstone.js';

const flagshipConfig: SiteConfig = {
  name: 'Aurora Studio',
  domain: 'aurora.studio',
  description: 'Award-winning 3D web experiences',
  theme: 'dark',
  features: { '3d': true, xr: true, analytics: true, blog: true, shop: false },
  performance: { targetFPS: 60, maxDrawCalls: 50, maxTextureSize: 2048, lazyLoad3D: true, adaptiveQuality: true },
  seo: { title: 'Aurora Studio', description: 'Award-winning 3D web experiences and interactive installations', keywords: ['3d', 'webgl', 'webxr'], ogImage: '/og.jpg', structuredData: true },
  accessibility: { reducedMotion: true, keyboardNav: true, screenReader: true, highContrast: true },
};

describe('config validation', () => {
  it('validates good config', () => {
    const result = validateConfig(flagshipConfig);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
  it('warns on high draw calls', () => {
    const bad = { ...flagshipConfig, performance: { ...flagshipConfig.performance, maxDrawCalls: 150 } };
    expect(validateConfig(bad).warnings.length).toBeGreaterThan(0);
  });
  it('errors on low FPS target', () => {
    const bad = { ...flagshipConfig, performance: { ...flagshipConfig.performance, targetFPS: 20 } };
    expect(validateConfig(bad).valid).toBe(false);
  });
});

describe('budget report', () => {
  it('generates report', () => {
    const report = generateBudgetReport(flagshipConfig);
    expect(report.status).toBe('pass');
    expect(report.budget.drawCalls).toBe(50);
    expect(report.actual.drawCalls).toBeLessThanOrEqual(report.budget.drawCalls);
  });
});

describe('checklists', () => {
  it('SEO checklist has items', () => {
    const items = generateSEOChecklist(flagshipConfig);
    expect(items.length).toBeGreaterThan(5);
    expect(items.every(i => i.status)).toBe(true);
  });
  it('a11y checklist passes', () => {
    const items = generateA11yChecklist(flagshipConfig);
    const fails = items.filter(i => i.status === 'fail');
    expect(fails).toHaveLength(0);
  });
  it('deploy checklist has warnings', () => {
    const items = generateDeployChecklist(flagshipConfig);
    expect(items.some(i => i.status === 'warn')).toBe(true);
  });
});

describe('features and routes', () => {
  it('gets enabled features', () => {
    const features = getEnabledFeatures(flagshipConfig);
    expect(features).toContain('3d');
    expect(features).toContain('xr');
    expect(features).toContain('blog');
    expect(features).not.toContain('shop');
  });
  it('generates routes', () => {
    const routes = generateRoutes(flagshipConfig);
    expect(routes).toContainEqual({ path: '/', component: 'HomePage' });
    expect(routes).toContainEqual({ path: '/blog', component: 'BlogPage' });
    expect(routes).toContainEqual({ path: '/xr', component: 'XRPage' });
    expect(routes).not.toContainEqual({ path: '/shop', component: 'ShopPage' });
  });
});
