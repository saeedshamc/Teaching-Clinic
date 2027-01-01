// Accessibility for 3D — reduced motion, keyboard alternatives,
// text alternatives, ARIA for canvas, contrast checks.

// Reduced motion detection
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Animation duration adjuster — respects reduced motion
export function adjustDuration(baseMs: number, reducedMotion = prefersReducedMotion()): number {
  if (reducedMotion) return Math.min(baseMs * 0.3, 200); // very short or instant
  return baseMs;
}

// Keyboard navigation for 3D scenes
export interface KeyboardAction {
  key: string;
  description: string;
  action: () => void;
}

export class KeyboardNavigator {
  private actions = new Map<string, KeyboardAction>();

  register(action: KeyboardAction) {
    this.actions.set(action.key, action);
  }

  handleKey(key: string): boolean {
    const action = this.actions.get(key);
    if (action) {
      action.action();
      return true;
    }
    return false;
  }

  getHelpText(): string {
    return Array.from(this.actions.values())
      .map(a => `${a.key}: ${a.description}`)
      .join('\n');
  }
}

// Text alternative generator for 3D scenes
export interface SceneDescription {
  title: string;
  objects: { name: string; description: string; position?: string }[];
  interactions: string[];
}

export function generateAltText(scene: SceneDescription): string {
  const objects = scene.objects.map(o =>
    `${o.name}${o.position ? ` at ${o.position}` : ''} — ${o.description}`
  ).join('. ');
  const interactions = scene.interactions.length > 0
    ? ` Interactions: ${scene.interactions.join(', ')}.`
    : '';
  return `${scene.title}. ${objects}.${interactions}`;
}

// ARIA attributes for canvas
export function canvasAriaAttributes(description: string): Record<string, string> {
  return {
    role: 'img',
    'aria-label': description,
    'aria-describedby': 'canvas-description',
  };
}

// Contrast checker for UI overlay on 3D
export function contrastRatio(fg: string, bg: string): number {
  const lum = (hex: string) => {
    const rgb = hex.replace('#', '').match(/.{2}/g)!.map(h => parseInt(h, 16) / 255);
    const [r, g, b] = rgb.map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const l1 = lum(fg);
  const l2 = lum(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsWCAG(ratio: number, level: 'AA' | 'AAA' = 'AA'): boolean {
  return level === 'AA' ? ratio >= 4.5 : ratio >= 7;
}

// Focus management for 3D canvas
export class FocusManager {
  private canvas: HTMLElement | null = null;
  private previousFocus: HTMLElement | null = null;

  setCanvas(canvas: HTMLElement) {
    this.canvas = canvas;
    canvas.setAttribute?.('tabindex', '0');
    canvas.setAttribute?.('role', 'application');
    canvas.setAttribute?.('aria-label', 'Interactive 3D scene. Use arrow keys to navigate.');
  }

  enter() {
    if (typeof document !== 'undefined') {
      this.previousFocus = document.activeElement as HTMLElement;
    }
    this.canvas?.focus?.();
  }

  exit() {
    this.previousFocus?.focus?.();
  }
}

// Screen reader announcement for scene changes
export class SceneAnnouncer {
  private liveRegion: HTMLElement | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      this.liveRegion = document.createElement('div');
      this.liveRegion.setAttribute('aria-live', 'polite');
      this.liveRegion.setAttribute('aria-atomic', 'true');
      this.liveRegion.className = 'sr-only';
      document.body.appendChild(this.liveRegion);
    }
  }

  announce(message: string) {
    if (this.liveRegion) {
      this.liveRegion.textContent = message;
    }
  }

  dispose() {
    this.liveRegion?.remove();
  }
}
