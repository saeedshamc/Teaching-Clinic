// Art direction & composition — visual hierarchy, framing, rule of thirds.

export interface Vec3 { x: number; y: number; z: number }
export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const sub = (a: Vec3, b: Vec3): Vec3 => vec3(a.x - b.x, a.y - b.y, a.z - b.z);
export const length = (v: Vec3) => Math.hypot(v.x, v.y, v.z);
export const normalize = (v: Vec3): Vec3 => {
  const l = length(v);
  return l > 0 ? vec3(v.x / l, v.y / l, v.z / l) : vec3();
};

// --- Rule of thirds ---

export interface RuleOfThirds {
  verticalLines: [number, number, number]; // x positions (0-1)
  horizontalLines: [number, number, number]; // y positions (0-1)
  intersections: { x: number; y: number }[];
}

export function ruleOfThirds(): RuleOfThirds {
  const v: [number, number, number] = [1 / 3, 0.5, 2 / 3];
  const h: [number, number, number] = [1 / 3, 0.5, 2 / 3];
  const intersections: { x: number; y: number }[] = [];
  for (const x of v) {
    for (const y of h) {
      intersections.push({ x, y });
    }
  }
  return { verticalLines: v, horizontalLines: h, intersections };
}

// Check if a screen position is on a rule-of-thirds intersection (within tolerance).
export function onThirdsIntersection(sx: number, sy: number, tolerance = 0.05): boolean {
  const thirds = ruleOfThirds();
  return thirds.intersections.some(p =>
    Math.abs(p.x - sx) < tolerance && Math.abs(p.y - sy) < tolerance
  );
}

// --- Focal point analysis ---

export interface FocalPoint {
  worldPos: Vec3;
  screenPos: { x: number; y: number }; // 0-1 normalized
  importance: number; // 0-1
  type: 'primary' | 'secondary' | 'accent';
}

export function classifyFocalPoint(importance: number): FocalPoint['type'] {
  if (importance >= 0.7) return 'primary';
  if (importance >= 0.4) return 'secondary';
  return 'accent';
}

// --- Visual hierarchy ---

export interface VisualElement {
  id: string;
  importance: number; // 0-1
  size: number;       // relative size
  contrast: number;   // 0-1
  motion: number;     // 0-1 (animated = more attention)
}

export function computeAttentionScore(el: VisualElement): number {
  // Weighted combination: importance * 0.4 + contrast * 0.3 + motion * 0.2 + size * 0.1
  return el.importance * 0.4 + el.contrast * 0.3 + el.motion * 0.2 + Math.min(el.size, 1) * 0.1;
}

export function sortByAttention(elements: VisualElement[]): VisualElement[] {
  return [...elements].sort((a, b) => computeAttentionScore(b) - computeAttentionScore(a));
}

// --- Camera framing ---

export interface CameraFraming {
  subjectPos: Vec3;
  subjectSize: number; // bounding sphere radius
  distance: number;
  fov: number; // degrees
  aspect: number;
}

// Calculate camera distance to fit subject in frame.
export function fitDistance(subjectSize: number, fovDeg: number, aspect: number, padding = 1.2): number {
  const fovRad = (fovDeg * Math.PI) / 180;
  const vFov = fovRad;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
  const minFov = Math.min(vFov, hFov);
  return (subjectSize * padding) / Math.tan(minFov / 2);
}

// Rule of thirds framing: place subject at intersection, not center.
export function thirdsFramingOffset(aspect: number): { x: number; y: number } {
  // Offset camera so subject appears at right-third or left-third
  const offset = (2 / 3 - 0.5) * aspect; // shift right
  return { x: offset, y: 0 };
}

// --- Leading lines / depth ---

export function leadingLineDirection(from: Vec3, to: Vec3): Vec3 {
  return normalize(sub(to, from));
}

// --- Color harmony for 3D scenes ---

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  harmony: 'complementary' | 'analogous' | 'triadic' | 'monochromatic';
}

export const RECOMMENDED_PALETTES: ColorPalette[] = [
  { primary: '#2563eb', secondary: '#1e40af', accent: '#f59e0b', background: '#0f172a', harmony: 'complementary' },
  { primary: '#10b981', secondary: '#059669', accent: '#f97316', background: '#064e3b', harmony: 'analogous' },
  { primary: '#8b5cf6', secondary: '#7c3aed', accent: '#ec4899', background: '#1e1b4b', harmony: 'triadic' },
  { primary: '#64748b', secondary: '#475569', accent: '#e2e8f0', background: '#0f172a', harmony: 'monochromatic' },
];

// --- Composition checklist ---

export const COMPOSITION_CHECKLIST = [
  'Focal point clear (primary element stands out)',
  'Rule of thirds applied (subject not centered)',
  'Visual hierarchy established (importance → attention)',
  'Depth layers present (foreground/midground/background)',
  'Leading lines guide eye to focal point',
  'Color palette cohesive (2-3 colors + accent)',
  'Negative space balanced (not too crowded)',
  'Motion purposeful (not distracting)',
];
