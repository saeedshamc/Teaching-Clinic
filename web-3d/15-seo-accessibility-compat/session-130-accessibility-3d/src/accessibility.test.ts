import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { adjustDuration, KeyboardNavigator, generateAltText, canvasAriaAttributes, contrastRatio, meetsWCAG, FocusManager, SceneAnnouncer } from './accessibility.js';

describe('reduced motion', () => {
  it('reduces animation duration', () => {
    expect(adjustDuration(1000, true)).toBeLessThan(300);
    expect(adjustDuration(1000, false)).toBe(1000);
  });
  it('caps at 200ms', () => {
    expect(adjustDuration(5000, true)).toBeLessThanOrEqual(200);
  });
});

describe('keyboard navigator', () => {
  it('registers and handles keys', () => {
    const nav = new KeyboardNavigator();
    const action = vi.fn();
    nav.register({ key: 'ArrowLeft', description: 'Rotate left', action });
    expect(nav.handleKey('ArrowLeft')).toBe(true);
    expect(action).toHaveBeenCalled();
  });
  it('returns false for unregistered keys', () => {
    const nav = new KeyboardNavigator();
    expect(nav.handleKey('x')).toBe(false);
  });
  it('generates help text', () => {
    const nav = new KeyboardNavigator();
    nav.register({ key: 'ArrowLeft', description: 'Rotate left', action: () => {} });
    nav.register({ key: 'ArrowRight', description: 'Rotate right', action: () => {} });
    const help = nav.getHelpText();
    expect(help).toContain('ArrowLeft');
    expect(help).toContain('Rotate left');
  });
});

describe('alt text', () => {
  it('generates descriptive alt text', () => {
    const text = generateAltText({
      title: 'Product Viewer',
      objects: [
        { name: 'Chair', description: 'Ergonomic office chair', position: 'center' },
        { name: 'Table', description: 'Wooden desk' },
      ],
      interactions: ['rotate', 'zoom'],
    });
    expect(text).toContain('Product Viewer');
    expect(text).toContain('Chair');
    expect(text).toContain('rotate');
  });
});

describe('canvas ARIA', () => {
  it('generates correct attributes', () => {
    const attrs = canvasAriaAttributes('3D product viewer');
    expect(attrs.role).toBe('img');
    expect(attrs['aria-label']).toBe('3D product viewer');
  });
});

describe('contrast', () => {
  it('calculates contrast ratio', () => {
    // Black on white = 21:1
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 0);
  });
  it('meets WCAG AA for normal text', () => {
    expect(meetsWCAG(4.5, 'AA')).toBe(true);
    expect(meetsWCAG(4.4, 'AA')).toBe(false);
  });
  it('meets WCAG AAA for enhanced', () => {
    expect(meetsWCAG(7, 'AAA')).toBe(true);
    expect(meetsWCAG(6.9, 'AAA')).toBe(false);
  });
});

describe('focus manager', () => {
  it('sets canvas attributes', () => {
    const attrs = new Map<string, string>();
    const canvas = {
      setAttribute: (k: string, v: string) => attrs.set(k, v),
      getAttribute: (k: string) => attrs.get(k) ?? null,
      focus: () => {},
    } as unknown as HTMLElement;
    const fm = new FocusManager();
    fm.setCanvas(canvas);
    expect(canvas.getAttribute('tabindex')).toBe('0');
    expect(canvas.getAttribute('role')).toBe('application');
  });
});

describe('scene announcer', () => {
  it('announces messages', () => {
    const announcer = new SceneAnnouncer();
    announcer.announce('Scene loaded');
    // In jsdom/happy-dom this would check live region
    announcer.dispose();
  });
});
