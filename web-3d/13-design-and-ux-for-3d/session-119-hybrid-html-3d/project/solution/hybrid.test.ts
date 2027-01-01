import { describe, it, expect } from 'vitest';
import {
  LAYOUT_PATTERNS, CAMERA_UX_PATTERNS, createOverlayManager,
  calculateZIndex, isMobileViewport, adaptLayoutForMobile,
  HYBRID_PERFORMANCE_TIPS,
} from './hybrid';

describe('hybrid html + 3d', () => {
  it('layout patterns cover common use cases', () => {
    expect(LAYOUT_PATTERNS.hero3d).toBeDefined();
    expect(LAYOUT_PATTERNS.productViewer).toBeDefined();
    expect(LAYOUT_PATTERNS.scrollStory).toBeDefined();
  });

  it('hero3d has fixed canvas and parallax scroll', () => {
    expect(LAYOUT_PATTERNS.hero3d.canvas.position).toBe('fixed');
    expect(LAYOUT_PATTERNS.hero3d.scrollBehavior).toBe('parallax');
    expect(LAYOUT_PATTERNS.hero3d.overlays.length).toBeGreaterThan(0);
  });

  it('productViewer has interactive canvas', () => {
    expect(LAYOUT_PATTERNS.productViewer.canvas.pointerEvents).toBe('auto');
    expect(LAYOUT_PATTERNS.productViewer.scrollBehavior).toBe('instant');
  });

  it('camera UX patterns have accessibility', () => {
    for (const pattern of CAMERA_UX_PATTERNS) {
      expect(pattern.accessibility.length).toBeGreaterThan(0);
    }
  });

  it('orbit pattern has keyboard controls', () => {
    const orbit = CAMERA_UX_PATTERNS.find(p => p.pattern === 'orbit')!;
    expect(orbit.accessibility.some(a => a.includes('Keyboard'))).toBe(true);
  });

  it('cinematic pattern has skip option', () => {
    const cinematic = CAMERA_UX_PATTERNS.find(p => p.pattern === 'cinematic')!;
    expect(cinematic.accessibility.some(a => a.includes('Skip'))).toBe(true);
  });

  it('overlay manager works', () => {
    const manager = createOverlayManager(LAYOUT_PATTERNS.hero3d);
    expect(manager.get('nav')).toBeDefined();
    expect(manager.all().length).toBeGreaterThan(0);
    
    manager.update('nav', { content: 'New Logo' });
    expect(manager.get('nav')?.content).toBe('New Logo');
  });

  it('z-index layers are correct', () => {
    expect(calculateZIndex('background')).toBeLessThan(calculateZIndex('canvas'));
    expect(calculateZIndex('canvas')).toBeLessThan(calculateZIndex('overlay'));
    expect(calculateZIndex('overlay')).toBeLessThan(calculateZIndex('ui'));
  });

  it('mobile detection works', () => {
    expect(isMobileViewport(375)).toBe(true);
    expect(isMobileViewport(1024)).toBe(false);
    expect(isMobileViewport(768)).toBe(false); // boundary
  });

  it('mobile adaptation simplifies overlays', () => {
    const mobile = adaptLayoutForMobile(LAYOUT_PATTERNS.hero3d);
    // Mobile should have simplified positions
    expect(mobile.overlays.every(o => o.pointerEvents === 'auto' || o.pointerEvents === 'none')).toBe(true);
  });

  it('performance tips are practical', () => {
    expect(HYBRID_PERFORMANCE_TIPS.length).toBeGreaterThanOrEqual(5);
    expect(HYBRID_PERFORMANCE_TIPS.some(t => t.includes('pointer-events'))).toBe(true);
  });
});
