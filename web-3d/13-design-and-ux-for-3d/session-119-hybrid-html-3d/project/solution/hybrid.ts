// Hybrid HTML + 3D layouts — DOM overlay, camera UX, scroll integration.

export interface HybridLayout {
  canvas: { position: 'fixed' | 'absolute' | 'relative'; zIndex: number; pointerEvents: 'none' | 'auto' };
  overlays: OverlayElement[];
  scrollBehavior: 'smooth' | 'instant' | 'parallax';
}

export interface OverlayElement {
  id: string;
  type: 'text' | 'button' | 'image' | 'video' | 'form';
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center' | 'custom';
  zIndex: number;
  pointerEvents: 'auto' | 'none';
  content: string;
}

// Common hybrid layout patterns.
export const LAYOUT_PATTERNS = {
  hero3d: {
    canvas: { position: 'fixed' as const, zIndex: 0, pointerEvents: 'none' as const },
    overlays: [
      { id: 'nav', type: 'text' as const, position: 'top-left' as const, zIndex: 10, pointerEvents: 'auto' as const, content: 'Logo + Nav' },
      { id: 'cta', type: 'button' as const, position: 'bottom-center' as const, zIndex: 10, pointerEvents: 'auto' as const, content: 'Call to Action' },
    ],
    scrollBehavior: 'parallax' as const,
  },
  productViewer: {
    canvas: { position: 'relative' as const, zIndex: 0, pointerEvents: 'auto' as const },
    overlays: [
      { id: 'title', type: 'text' as const, position: 'top-left' as const, zIndex: 10, pointerEvents: 'none' as const, content: 'Product Name' },
      { id: 'price', type: 'text' as const, position: 'top-right' as const, zIndex: 10, pointerEvents: 'none' as const, content: '$99' },
      { id: 'controls', type: 'button' as const, position: 'bottom-center' as const, zIndex: 10, pointerEvents: 'auto' as const, content: 'Color/Size selectors' },
    ],
    scrollBehavior: 'instant' as const,
  },
  scrollStory: {
    canvas: { position: 'fixed' as const, zIndex: 0, pointerEvents: 'none' as const },
    overlays: [
      { id: 'chapter1', type: 'text' as const, position: 'center' as const, zIndex: 10, pointerEvents: 'none' as const, content: 'Chapter 1 text' },
      { id: 'chapter2', type: 'text' as const, position: 'center' as const, zIndex: 10, pointerEvents: 'none' as const, content: 'Chapter 2 text' },
    ],
    scrollBehavior: 'parallax' as const,
  },
};

// --- Camera UX patterns ---

export interface CameraUX {
  pattern: 'orbit' | 'follow' | 'fixed' | 'cinematic' | 'first-person';
  controls: string[];
  bestFor: string[];
  accessibility: string[];
}

export const CAMERA_UX_PATTERNS: CameraUX[] = [
  {
    pattern: 'orbit',
    controls: ['drag to rotate', 'scroll to zoom', 'right-click pan'],
    bestFor: ['Product viewers', 'Architecture', 'Object inspection'],
    accessibility: ['Keyboard arrows for rotation', 'Tab for zoom', 'Screen reader announcements'],
  },
  {
    pattern: 'follow',
    controls: ['camera follows subject', 'mouse influence', 'scroll for distance'],
    bestFor: ['Characters', 'Vehicles', 'Guided tours'],
    accessibility: ['Reduced motion option', 'Keyboard alternative for mouse'],
  },
  {
    pattern: 'fixed',
    controls: ['no user control', 'auto-animation'],
    bestFor: ['Backgrounds', 'Ambient scenes', 'Hero sections'],
    accessibility: ['Pause button', 'Reduced motion respect'],
  },
  {
    pattern: 'cinematic',
    controls: ['scroll-driven camera path', 'timeline animation'],
    bestFor: ['Storytelling', 'Product reveals', 'Scroll experiences'],
    accessibility: ['Skip button', 'Progress indicator', 'Keyboard navigation'],
  },
];

// --- Scroll integration ---

export interface ScrollConfig {
  trigger: 'scroll' | 'wheel' | 'touch' | 'keyboard';
  direction: 'vertical' | 'horizontal' | 'both';
  behavior: 'smooth' | 'instant' | 'parallax';
  sections: ScrollSection[];
}

export interface ScrollSection {
  id: string;
  scrollRange: [number, number]; // 0-1 normalized
  cameraPath: { position: [number, number, number]; lookAt: [number, number, number] }[];
  overlayContent: string;
}

// --- DOM overlay management ---

export function createOverlayManager(layout: HybridLayout) {
  const overlays = new Map<string, OverlayElement>();
  
  for (const overlay of layout.overlays) {
    overlays.set(overlay.id, overlay);
  }
  
  return {
    get: (id: string) => overlays.get(id),
    all: () => Array.from(overlays.values()),
    update: (id: string, updates: Partial<OverlayElement>) => {
      const existing = overlays.get(id);
      if (existing) overlays.set(id, { ...existing, ...updates });
    },
    remove: (id: string) => overlays.delete(id),
  };
}

// --- Z-index management ---

export function calculateZIndex(layer: 'background' | 'canvas' | 'overlay' | 'ui'): number {
  const layers = { background: 0, canvas: 1, overlay: 10, ui: 100 };
  return layers[layer];
}

// --- Responsive hybrid layout ---

export function isMobileViewport(width: number): boolean {
  return width < 768;
}

export function adaptLayoutForMobile(layout: HybridLayout): HybridLayout {
  if (!isMobileViewport(1024)) return layout; // assume desktop
  
  // Simplify overlays for mobile
  return {
    ...layout,
    overlays: layout.overlays.map(o => ({
      ...o,
      position: o.position === 'custom' ? 'bottom-center' : o.position,
      pointerEvents: o.type === 'button' ? 'auto' : 'none',
    })),
  };
}

// --- Performance considerations ---

export const HYBRID_PERFORMANCE_TIPS = [
  'Use pointer-events: none on canvas when overlays are interactive',
  'Debounce scroll events for parallax',
  'Use transform3d for overlay animations (GPU accelerated)',
  'Lazy load 3D content below fold',
  'Limit overlay count (< 10 for performance)',
  'Use will-change sparingly (memory cost)',
];
