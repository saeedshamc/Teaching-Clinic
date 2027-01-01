// Typography in 3D — 3D text, HTML overlay, readability, font loading.

export interface TypographyOptions {
  font: string;
  size: number;
  depth: number;        // extrusion depth for 3D text
  curveSegments: number;
  bevelEnabled: boolean;
  bevelThickness: number;
  bevelSize: number;
  bevelSegments: number;
}

export const DEFAULT_TYPOGRAPHY: TypographyOptions = {
  font: 'helvetiker',
  size: 1,
  depth: 0.2,
  curveSegments: 12,
  bevelEnabled: true,
  bevelThickness: 0.02,
  bevelSize: 0.02,
  bevelSegments: 3,
};

// Font recommendations for 3D text.
export const FONT_RECOMMENDATIONS = [
  { name: 'helvetiker', type: 'sans-serif', weight: 'bold', bestFor: 'Headlines, logos' },
  { name: 'optimer', type: 'serif', weight: 'regular', bestFor: 'Elegant, classic' },
  { name: 'gentilis', type: 'sans-serif', weight: 'regular', bestFor: 'Modern, clean' },
  { name: 'droid sans', type: 'sans-serif', weight: 'regular', bestFor: 'UI, body text' },
];

// --- HTML overlay vs 3D text ---

export interface TextApproach {
  method: '3d-text' | 'html-overlay' | 'sdf-text' | 'canvas-texture';
  pros: string[];
  cons: string[];
  bestFor: string[];
  performance: 'high' | 'medium' | 'low';
  accessibility: 'good' | 'poor' | 'none';
}

export const TEXT_APPROACHES: TextApproach[] = [
  {
    method: '3d-text',
    pros: ['Real geometry', 'Interactive', 'Lighting/shadows', 'Depth'],
    cons: ['Heavy geometry', 'Font loading required', 'Performance cost'],
    bestFor: ['Logos', 'Hero titles', 'Interactive text'],
    performance: 'low',
    accessibility: 'poor',
  },
  {
    method: 'html-overlay',
    pros: ['Crisp text', 'SEO friendly', 'Accessible', 'Fast'],
    cons: ['No 3D depth', 'Z-fighting risk', 'Not interactive in 3D'],
    bestFor: ['UI text', 'Labels', 'Captions', 'SEO content'],
    performance: 'high',
    accessibility: 'good',
  },
  {
    method: 'sdf-text',
    pros: ['Scalable', 'GPU efficient', 'Crisp at any size'],
    cons: ['Complex setup', 'Limited to screen-space', 'Font atlas needed'],
    bestFor: ['HUD text', 'Labels', 'Minimaps'],
    performance: 'medium',
    accessibility: 'none',
  },
  {
    method: 'canvas-texture',
    pros: ['Simple', 'Any font', 'Dynamic content'],
    cons: ['Not interactive', 'Resolution limited', 'No depth'],
    bestFor: ['Signs', 'Billboards', 'Dynamic labels'],
    performance: 'medium',
    accessibility: 'none',
  },
];

// --- Readability guidelines ---

export interface ReadabilityGuideline {
  aspect: string;
  recommendation: string;
  reason: string;
}

export const READABILITY_GUIDELINES: ReadabilityGuideline[] = [
  { aspect: 'Min font size', recommendation: '16px equivalent', reason: 'Legibility threshold' },
  { aspect: 'Contrast ratio', recommendation: '4.5:1 minimum', reason: 'WCAG AA compliance' },
  { aspect: 'Line height', recommendation: '1.4-1.6', reason: 'Readable spacing' },
  { aspect: 'Letter spacing', recommendation: '-0.02 to 0.05em', reason: 'Avoid crowding/stretching' },
  { aspect: '3D text depth', recommendation: '0.05-0.2 units', reason: 'Too much = unreadable' },
  { aspect: 'Camera distance', recommendation: 'Text fills 30-50% of frame', reason: 'Optimal readability' },
];

// --- Typography scale for 3D scenes ---

export const TYPOGRAPHY_SCALE = {
  hero: { size: 3.0, depth: 0.3, weight: 'bold' },
  heading: { size: 2.0, depth: 0.2, weight: 'bold' },
  subheading: { size: 1.2, depth: 0.1, weight: 'medium' },
  body: { size: 0.8, depth: 0.05, weight: 'regular' },
  caption: { size: 0.5, depth: 0.02, weight: 'regular' },
};

// --- Font loading ---

export interface FontLoader {
  loadFont(url: string): Promise<ArrayBuffer>;
  parseFont(data: ArrayBuffer): FontData;
}

export interface FontData {
  family: string;
  weight: string;
  glyphs: Map<string, GlyphData>;
}

export interface GlyphData {
  advance: number;
  boundingBox: { x: number; y: number; w: number; h: number };
  contours: number[][];
}

// --- Text layout in 3D ---

export function calculateTextWidth(text: string, fontSize: number, charWidth = 0.6): number {
  return text.length * fontSize * charWidth;
}

export function centerText(text: string, fontSize: number): number {
  return -calculateTextWidth(text, fontSize) / 2;
}

// --- Accessibility ---

export const ACCESSIBILITY_CHECKLIST = [
  'Provide alt text for 3D text',
  'Ensure contrast ratio 4.5:1',
  'Min font size 16px equivalent',
  'Keyboard navigation for interactive text',
  'Screen reader support via HTML overlay',
  'Reduced motion for animated text',
];
