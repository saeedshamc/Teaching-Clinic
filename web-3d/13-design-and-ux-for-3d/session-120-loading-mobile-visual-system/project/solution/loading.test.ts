import { describe, it, expect } from 'vitest';
import {
  LOADING_CONFIGS, LoadingProgress, TOUCH_TARGETS,
  isAccessibleTouchTarget, isMobile, isTablet, isDesktop,
  getBreakpoint, BREAKPOINTS, DEFAULT_TOKENS,
  VISUAL_SYSTEM_CHECKLIST,
} from './loading';

describe('loading, mobile & visual system', () => {
  it('loading configs cover different scenarios', () => {
    expect(LOADING_CONFIGS.fast).toBeDefined();
    expect(LOADING_CONFIGS.slow).toBeDefined();
    expect(LOADING_CONFIGS.critical).toBeDefined();
    expect(LOADING_CONFIGS.critical.minDisplayTime).toBeGreaterThan(LOADING_CONFIGS.fast.minDisplayTime);
  });

  it('loading progress tracks correctly', () => {
    const loader = new LoadingProgress(100);
    loader.start();
    loader.update(50);
    expect(loader.getProgress()).toBe(50);
    loader.update(100);
    expect(loader.getProgress()).toBe(100);
  });

  it('loading progress respects min time', () => {
    const loader = new LoadingProgress(10000); // 10s min
    loader.start();
    loader.update(100);
    // Immediately after start, canComplete should be false due to min time
    // (elapsed < minTime)
    expect(loader.canComplete()).toBe(false);
  });

  it('touch targets meet accessibility', () => {
    expect(isAccessibleTouchTarget(44, 44)).toBe(true);
    expect(isAccessibleTouchTarget(40, 40)).toBe(false);
    expect(isAccessibleTouchTarget(48, 48)).toBe(true);
  });

  it('viewport detection works', () => {
    expect(isMobile(375)).toBe(true);
    expect(isTablet(800)).toBe(true);
    expect(isDesktop(1200)).toBe(true);
    expect(isMobile(1024)).toBe(false);
  });

  it('breakpoint detection works', () => {
    expect(getBreakpoint(375)).toBe('mobile');
    expect(getBreakpoint(800)).toBe('tablet');
    expect(getBreakpoint(1200)).toBe('desktop');
    expect(getBreakpoint(1600)).toBe('wide');
  });

  it('design tokens have consistent structure', () => {
    expect(DEFAULT_TOKENS.colors.primary).toMatch(/^#[0-9a-f]{6}$/i);
    expect(DEFAULT_TOKENS.spacing.md).toBe(16);
    expect(DEFAULT_TOKENS.typography.fontSize.md).toBe(16);
  });

  it('spacing follows 4px/8px base', () => {
    const spacing = DEFAULT_TOKENS.spacing;
    expect(spacing.xs).toBe(4);
    expect(spacing.sm).toBe(8);
    expect(spacing.md).toBe(16);
    expect(spacing.lg).toBe(24);
    expect(spacing.xl).toBe(32);
  });

  it('visual system checklist is comprehensive', () => {
    expect(VISUAL_SYSTEM_CHECKLIST.length).toBeGreaterThanOrEqual(8);
    expect(VISUAL_SYSTEM_CHECKLIST.some(c => c.includes('Color'))).toBe(true);
    expect(VISUAL_SYSTEM_CHECKLIST.some(c => c.includes('Typography'))).toBe(true);
  });
});
