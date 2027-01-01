// Loading UX, mobile-first interaction & coherent visual system.

// --- Loading states ---

export type LoadingState = 'idle' | 'loading' | 'loaded' | 'error';

export interface LoadingConfig {
  minDisplayTime: number;  // ms — avoid flash
  progressStyle: 'bar' | 'spinner' | 'percentage' | 'custom';
  skeletonEnabled: boolean;
  errorRetry: boolean;
}

export const LOADING_CONFIGS: Record<string, LoadingConfig> = {
  fast: { minDisplayTime: 200, progressStyle: 'spinner', skeletonEnabled: false, errorRetry: true },
  slow: { minDisplayTime: 500, progressStyle: 'bar', skeletonEnabled: true, errorRetry: true },
  critical: { minDisplayTime: 1000, progressStyle: 'percentage', skeletonEnabled: true, errorRetry: true },
};

// --- Loading progress ---

export class LoadingProgress {
  private progress = 0;
  private startTime = 0;
  private minTime = 0;

  constructor(minTime = 500) {
    this.minTime = minTime;
  }

  start() {
    this.progress = 0;
    this.startTime = Date.now();
  }

  update(value: number) {
    this.progress = Math.min(100, Math.max(0, value));
  }

  // Returns true if loading can be considered complete
  canComplete(): boolean {
    const elapsed = Date.now() - this.startTime;
    return this.progress >= 100 && elapsed >= this.minTime;
  }

  getProgress(): number {
    return this.progress;
  }

  getElapsed(): number {
    return Date.now() - this.startTime;
  }
}

// --- Mobile-first interaction ---

export interface TouchTarget {
  minSize: number; // px — 44x44 recommended
  spacing: number; // px between targets
}

export const TOUCH_TARGETS: TouchTarget = {
  minSize: 44,
  spacing: 8,
};

// Check if touch target meets accessibility guidelines.
export function isAccessibleTouchTarget(width: number, height: number): boolean {
  return width >= TOUCH_TARGETS.minSize && height >= TOUCH_TARGETS.minSize;
}

// --- Mobile viewport detection ---

export function isMobile(width: number): boolean {
  return width < 768;
}

export function isTablet(width: number): boolean {
  return width >= 768 && width < 1024;
}

export function isDesktop(width: number): boolean {
  return width >= 1024;
}

// --- Responsive breakpoints ---

export const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
};

export function getBreakpoint(width: number): keyof typeof BREAKPOINTS {
  if (width >= BREAKPOINTS.wide) return 'wide';
  if (width >= BREAKPOINTS.desktop) return 'desktop';
  if (width >= BREAKPOINTS.tablet) return 'tablet';
  return 'mobile';
}

// --- Visual system tokens ---

export interface DesignTokens {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textMuted: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: {
    xs: number; sm: number; md: number; lg: number; xl: number;
  };
  typography: {
    fontFamily: string;
    fontSize: { xs: number; sm: number; md: number; lg: number; xl: number };
    fontWeight: { regular: number; medium: number; bold: number };
    lineHeight: { tight: number; normal: number; relaxed: number };
  };
  borderRadius: { sm: number; md: number; lg: number };
  shadows: { sm: string; md: string; lg: string };
}

export const DEFAULT_TOKENS: DesignTokens = {
  colors: {
    primary: '#2563eb',
    secondary: '#1e40af',
    accent: '#f59e0b',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f8fafc',
    textMuted: '#94a3b8',
    error: '#ef4444',
    success: '#10b981',
    warning: '#f59e0b',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: { xs: 12, sm: 14, md: 16, lg: 20, xl: 24 },
    fontWeight: { regular: 400, medium: 500, bold: 700 },
    lineHeight: { tight: 1.2, normal: 1.5, relaxed: 1.75 },
  },
  borderRadius: { sm: 4, md: 8, lg: 16 },
  shadows: {
    sm: '0 1px 2px rgba(0,0,0,0.1)',
    md: '0 4px 6px rgba(0,0,0,0.1)',
    lg: '0 10px 15px rgba(0,0,0,0.1)',
  },
};

// --- Coherent visual system checklist ---

export const VISUAL_SYSTEM_CHECKLIST = [
  'Color palette consistent (max 3 primary + accents)',
  'Typography scale consistent (modular scale)',
  'Spacing system consistent (4px/8px base)',
  'Border radius consistent (2-3 values)',
  'Shadow system consistent (3 levels)',
  'Icon style consistent (filled/outlined)',
  'Animation timing consistent (200-300ms)',
  'Loading states consistent (spinner/bar/skeleton)',
  'Error states consistent (color + icon + message)',
  'Focus states consistent (visible outline)',
];
