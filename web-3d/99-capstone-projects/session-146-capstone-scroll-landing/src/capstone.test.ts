import { describe, it, expect } from 'vitest';
import { createLandingPage, validateLandingPage, checkPerformanceBudget, auditAccessibility } from './capstone.js';

describe('landing page creation', () => {
  it('creates complete page', () => {
    const page = createLandingPage();
    expect(page.title).toBeDefined();
    expect(page.sections.length).toBeGreaterThanOrEqual(3);
    expect(page.hero.headline).toBeDefined();
    expect(page.seo.metaTitle).toBeDefined();
  });
});

describe('validation', () => {
  it('valid page passes', () => {
    const page = createLandingPage();
    const result = validateLandingPage(page);
    expect(result.valid).toBe(true);
    expect(result.issues).toHaveLength(0);
  });
  it('missing title fails', () => {
    const page = createLandingPage();
    page.title = '';
    const result = validateLandingPage(page);
    expect(result.valid).toBe(false);
    expect(result.issues).toContain('Missing title');
  });
  it('few sections fails', () => {
    const page = createLandingPage();
    page.sections = page.sections.slice(0, 2);
    const result = validateLandingPage(page);
    expect(result.issues).toContain('Need at least 3 sections');
  });
});

describe('performance budget', () => {
  it('passes within budget', () => {
    const page = createLandingPage();
    const result = checkPerformanceBudget(page, { js: 400, css: 40, total: 1800 });
    expect(result.passed).toBe(true);
  });
  it('fails when over budget', () => {
    const page = createLandingPage();
    const result = checkPerformanceBudget(page, { js: 600, css: 60, total: 2500 });
    expect(result.passed).toBe(false);
    expect(result.failures.length).toBeGreaterThan(0);
  });
});

describe('accessibility audit', () => {
  it('good page scores high', () => {
    const page = createLandingPage();
    const result = auditAccessibility(page);
    expect(result.score).toBeGreaterThanOrEqual(90);
  });
  it('missing features reduce score', () => {
    const page = createLandingPage();
    page.accessibility.reducedMotion = false;
    page.accessibility.keyboardNav = false;
    const result = auditAccessibility(page);
    expect(result.score).toBeLessThan(100);
    expect(result.issues.length).toBeGreaterThan(0);
  });
});
