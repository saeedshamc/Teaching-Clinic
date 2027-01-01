import { describe, it, expect } from 'vitest';
import { DOMAIN_MATRIX, recommendDomain, feasibilityCheck, PERFORMANCE_CHECKLIST, A11Y_CHECKLIST, type DomainRequirements } from './review.js';

describe('domain matrix', () => {
  it('has all 10 domains', () => {
    expect(Object.keys(DOMAIN_MATRIX)).toHaveLength(10);
  });
  it('each domain has frameworks', () => {
    for (const domain of Object.values(DOMAIN_MATRIX)) {
      expect(domain.frameworks.length).toBeGreaterThan(0);
      expect(domain.keyChallenges.length).toBeGreaterThan(0);
    }
  });
});

describe('domain recommendation', () => {
  it('recommends XR for XR requirements', () => {
    const req: DomainRequirements = {
      needsInteractivity: true, needsRealTime: false, needsXR: true,
      needsPhysics: false, needsAudio: false, targetAudience: 'consumer',
      performanceCritical: false,
    };
    const rec = recommendDomain(req);
    expect(rec[0]).toBe('webxr');
  });
  it('recommends education for education audience', () => {
    const req: DomainRequirements = {
      needsInteractivity: true, needsRealTime: false, needsXR: false,
      needsPhysics: false, needsAudio: false, targetAudience: 'education',
      performanceCritical: false,
    };
    const rec = recommendDomain(req);
    expect(rec).toContain('education');
  });
});

describe('feasibility check', () => {
  it('warns for XR without interactivity', () => {
    const req: DomainRequirements = {
      needsInteractivity: false, needsRealTime: false, needsXR: true,
      needsPhysics: false, needsAudio: false, targetAudience: 'consumer',
      performanceCritical: false,
    };
    const result = feasibilityCheck(req);
    expect(result.warnings.length).toBeGreaterThan(0);
  });
  it('passes for reasonable requirements', () => {
    const req: DomainRequirements = {
      needsInteractivity: true, needsRealTime: true, needsXR: false,
      needsPhysics: false, needsAudio: false, targetAudience: 'consumer',
      performanceCritical: false,
    };
    const result = feasibilityCheck(req);
    expect(result.feasible).toBe(true);
  });
});

describe('checklists', () => {
  it('has performance checklist items', () => {
    expect(PERFORMANCE_CHECKLIST.length).toBeGreaterThanOrEqual(10);
  });
  it('has accessibility checklist items', () => {
    expect(A11Y_CHECKLIST.length).toBeGreaterThanOrEqual(8);
  });
});
