import { describe, it, expect } from 'vitest';
import {
  DEFAULT_TYPOGRAPHY, FONT_RECOMMENDATIONS, TEXT_APPROACHES,
  READABILITY_GUIDELINES, TYPOGRAPHY_SCALE,
  calculateTextWidth, centerText, ACCESSIBILITY_CHECKLIST,
} from './typography';

describe('typography in 3d', () => {
  it('default typography has reasonable values', () => {
    expect(DEFAULT_TYPOGRAPHY.size).toBe(1);
    expect(DEFAULT_TYPOGRAPHY.depth).toBeLessThan(1);
    expect(DEFAULT_TYPOGRAPHY.bevelEnabled).toBe(true);
  });

  it('font recommendations cover styles', () => {
    expect(FONT_RECOMMENDATIONS.length).toBeGreaterThanOrEqual(3);
    const types = FONT_RECOMMENDATIONS.map(f => f.type);
    expect(types).toContain('sans-serif');
  });

  it('text approaches have pros/cons', () => {
    for (const approach of TEXT_APPROACHES) {
      expect(approach.pros.length).toBeGreaterThan(0);
      expect(approach.cons.length).toBeGreaterThan(0);
      expect(approach.bestFor.length).toBeGreaterThan(0);
    }
  });

  it('html-overlay has best accessibility', () => {
    const html = TEXT_APPROACHES.find(t => t.method === 'html-overlay')!;
    expect(html.accessibility).toBe('good');
    expect(html.performance).toBe('high');
  });

  it('3d-text has worst performance', () => {
    const t3d = TEXT_APPROACHES.find(t => t.method === '3d-text')!;
    expect(t3d.performance).toBe('low');
    expect(t3d.accessibility).toBe('poor');
  });

  it('readability guidelines include contrast', () => {
    const contrast = READABILITY_GUIDELINES.find(g => g.aspect.includes('Contrast'));
    expect(contrast?.recommendation).toContain('4.5:1');
  });

  it('typography scale has hierarchy', () => {
    expect(TYPOGRAPHY_SCALE.hero.size).toBeGreaterThan(TYPOGRAPHY_SCALE.body.size);
    expect(TYPOGRAPHY_SCALE.body.size).toBeGreaterThan(TYPOGRAPHY_SCALE.caption.size);
  });

  it('calculateTextWidth scales with length', () => {
    const w1 = calculateTextWidth('Hi', 1);
    const w2 = calculateTextWidth('Hello', 1);
    expect(w2).toBeGreaterThan(w1);
  });

  it('centerText returns negative offset', () => {
    const offset = centerText('Hello', 1);
    expect(offset).toBeLessThan(0);
  });

  it('accessibility checklist is comprehensive', () => {
    expect(ACCESSIBILITY_CHECKLIST.length).toBeGreaterThanOrEqual(5);
    expect(ACCESSIBILITY_CHECKLIST.some(c => c.includes('alt'))).toBe(true);
    expect(ACCESSIBILITY_CHECKLIST.some(c => c.includes('contrast'))).toBe(true);
  });
});
