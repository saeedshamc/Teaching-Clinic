import { describe, it, expect } from 'vitest';
import {
  ruleOfThirds, onThirdsIntersection, classifyFocalPoint,
  computeAttentionScore, sortByAttention, fitDistance,
  thirdsFramingOffset, leadingLineDirection,
  RECOMMENDED_PALETTES, COMPOSITION_CHECKLIST,
  type VisualElement,
} from './composition';

describe('art direction & composition', () => {
  it('rule of thirds has 9 intersections', () => {
    const thirds = ruleOfThirds();
    expect(thirds.intersections).toHaveLength(9);
    expect(thirds.verticalLines).toEqual([1/3, 0.5, 2/3]);
  });

  it('onThirdsIntersection detects correctly', () => {
    expect(onThirdsIntersection(1/3, 1/3)).toBe(true);
    expect(onThirdsIntersection(0.5, 0.5)).toBe(true);
    expect(onThirdsIntersection(0.1, 0.1)).toBe(false);
  });

  it('classifyFocalPoint works', () => {
    expect(classifyFocalPoint(0.8)).toBe('primary');
    expect(classifyFocalPoint(0.5)).toBe('secondary');
    expect(classifyFocalPoint(0.2)).toBe('accent');
  });

  it('attention score weights correctly', () => {
    const el: VisualElement = { id: 'a', importance: 1, size: 1, contrast: 1, motion: 1 };
    const score = computeAttentionScore(el);
    expect(score).toBeCloseTo(1, 1); // max score
  });

  it('sortByAttention orders correctly', () => {
    const elements: VisualElement[] = [
      { id: 'low', importance: 0.1, size: 0.1, contrast: 0.1, motion: 0.1 },
      { id: 'high', importance: 0.9, size: 0.9, contrast: 0.9, motion: 0.9 },
      { id: 'mid', importance: 0.5, size: 0.5, contrast: 0.5, motion: 0.5 },
    ];
    const sorted = sortByAttention(elements);
    expect(sorted[0].id).toBe('high');
    expect(sorted[2].id).toBe('low');
  });

  it('fitDistance calculates correctly', () => {
    const dist = fitDistance(1, 60, 1.6, 1.2);
    expect(dist).toBeGreaterThan(1);
    expect(dist).toBeLessThan(10);
  });

  it('thirdsFramingOffset shifts right', () => {
    const offset = thirdsFramingOffset(1.6);
    expect(offset.x).toBeGreaterThan(0);
  });

  it('leadingLineDirection normalizes', () => {
    const dir = leadingLineDirection({x:0,y:0,z:0}, {x:3,y:4,z:0});
    expect(Math.hypot(dir.x, dir.y, dir.z)).toBeCloseTo(1, 5);
  });

  it('recommended palettes have valid structure', () => {
    for (const p of RECOMMENDED_PALETTES) {
      expect(p.primary).toMatch(/^#[0-9a-f]{6}$/i);
      expect(p.harmony).toBeDefined();
    }
  });

  it('composition checklist is comprehensive', () => {
    expect(COMPOSITION_CHECKLIST.length).toBeGreaterThanOrEqual(8);
    expect(COMPOSITION_CHECKLIST.some(c => c.includes('focal'))).toBe(true);
    expect(COMPOSITION_CHECKLIST.some(c => c.includes('hierarchy'))).toBe(true);
  });
});
