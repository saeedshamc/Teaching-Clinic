// WebGPU/TSL maturity tracker — what's stable, experimental, and deprecated.

export type Maturity = 'stable' | 'experimental' | 'deprecated' | 'removed';

export interface FeatureStatus {
  name: string;
  maturity: Maturity;
  browsers: { chrome: string; firefox: string; safari: string; edge: string };
  notes: string;
  alternative?: string;
}

// WebGPU core features maturity (as of late 2025).
export const WEBGPU_MATURITY: FeatureStatus[] = [
  {
    name: 'WebGPU API',
    maturity: 'stable',
    browsers: { chrome: '113+', firefox: '141+', safari: '26+', edge: '113+' },
    notes: 'Baseline 2025 — all major browsers support it',
  },
  {
    name: 'Three.js WebGPURenderer',
    maturity: 'stable',
    browsers: { chrome: '113+', firefox: '141+', safari: '26+', edge: '113+' },
    notes: 'Default renderer in Three.js r170+',
  },
  {
    name: 'TSL (Three.js Shading Language)',
    maturity: 'stable',
    browsers: { chrome: '113+', firefox: '141+', safari: '26+', edge: '113+' },
    notes: 'Node-based shaders, auto WebGPU/WebGL',
  },
  {
    name: 'Compute shaders',
    maturity: 'stable',
    browsers: { chrome: '113+', firefox: '141+', safari: '26+', edge: '113+' },
    notes: 'Full GPU parallelism via WGSL',
  },
  {
    name: 'Storage buffers',
    maturity: 'stable',
    browsers: { chrome: '113+', firefox: '141+', safari: '26+', edge: '113+' },
    notes: 'Read-write GPU memory',
  },
  {
    name: 'timestamp-query',
    maturity: 'stable',
    browsers: { chrome: '113+', firefox: '141+', safari: '26+', edge: '113+' },
    notes: 'GPU profiling',
  },
  {
    name: 'subgroups',
    maturity: 'experimental',
    browsers: { chrome: 'behind-flag', firefox: 'behind-flag', safari: 'behind-flag', edge: 'behind-flag' },
    notes: 'Warp-level operations',
    alternative: 'Manual warp ops via compute',
  },
  {
    name: 'mesh-shading',
    maturity: 'experimental',
    browsers: { chrome: 'behind-flag', firefox: 'planned', safari: 'planned', edge: 'behind-flag' },
    notes: 'GPU-driven rendering, mesh shaders',
    alternative: 'Indirect draw + compute culling',
  },
  {
    name: 'ray-tracing',
    maturity: 'experimental',
    browsers: { chrome: 'behind-flag', firefox: 'planned', safari: 'planned', edge: 'behind-flag' },
    notes: 'Hardware ray tracing',
    alternative: 'Screen-space reflections, baked GI',
  },
  {
    name: 'WebGLRenderer',
    maturity: 'deprecated',
    browsers: { chrome: 'all', firefox: 'all', safari: 'all', edge: 'all' },
    notes: 'Still works but legacy — use WebGPURenderer',
    alternative: 'THREE.WebGPURenderer',
  },
  {
    name: 'ShaderMaterial + GLSL',
    maturity: 'deprecated',
    browsers: { chrome: 'all', firefox: 'all', safari: 'all', edge: 'all' },
    notes: 'Legacy shader approach',
    alternative: 'TSL NodeMaterial',
  },
  {
    name: 'sRGBEncoding',
    maturity: 'removed',
    browsers: { chrome: 'r152+', firefox: 'r152+', safari: 'r152+', edge: 'r152+' },
    notes: 'Removed in Three.js r152',
    alternative: 'renderer.outputColorSpace = SRGBColorSpace',
  },
  {
    name: 'Geometry (non-Buffer)',
    maturity: 'removed',
    browsers: { chrome: 'r125+', firefox: 'r125+', safari: 'r125+', edge: 'r125+' },
    notes: 'Removed — use BufferGeometry only',
    alternative: 'THREE.BufferGeometry',
  },
];

// Browser support matrix
export interface BrowserSupport {
  browser: string;
  webgpu: string;
  webgl2: string;
  webgl1: string;
}

export const BROWSER_SUPPORT: BrowserSupport[] = [
  { browser: 'Chrome', webgpu: '113+', webgl2: '56+', webgl1: '4+' },
  { browser: 'Edge', webgpu: '113+', webgl2: '79+', webgl1: '12+' },
  { browser: 'Firefox', webgpu: '141+', webgl2: '51+', webgl1: '4+' },
  { browser: 'Safari', webgpu: '26+', webgl2: '15+', webgl1: '5+' },
  { browser: 'Opera', webgpu: '99+', webgl2: '43+', webgl1: '12+' },
  { browser: 'Samsung Internet', webgpu: 'No', webgl2: '9+', webgl1: '4+' },
];

// Three.js version timeline
export interface VersionMilestone {
  version: string;
  date: string;
  change: string;
  impact: 'breaking' | 'feature' | 'deprecation';
}

export const THREE_TIMELINE: VersionMilestone[] = [
  { version: 'r152', date: '2023-04', change: 'Removed sRGBEncoding → outputColorSpace', impact: 'breaking' },
  { version: 'r154', date: '2023-07', change: 'Removed Geometry classes', impact: 'breaking' },
  { version: 'r155', date: '2023-08', change: 'WebGPURenderer introduced (experimental)', impact: 'feature' },
  { version: 'r163', date: '2024-01', change: 'TSL nodes stabilized', impact: 'feature' },
  { version: 'r167', date: '2024-06', change: 'WebGPURenderer becomes default for new projects', impact: 'feature' },
  { version: 'r170', date: '2024-11', change: 'WebGPURenderer fully stable', impact: 'feature' },
  { version: 'r172', date: '2025-01', change: 'WebGLRenderer marked legacy', impact: 'deprecation' },
];

// --- Query helpers ---

export function getFeaturesByMaturity(maturity: Maturity): FeatureStatus[] {
  return WEBGPU_MATURITY.filter(f => f.maturity === maturity);
}

export function getBrowserSupport(browser: string): BrowserSupport | undefined {
  return BROWSER_SUPPORT.find(b => b.browser.toLowerCase() === browser.toLowerCase());
}

export function canUseWebGPU(browser: string): boolean {
  const support = getBrowserSupport(browser);
  return support?.webgpu !== 'No' && support?.webgpu !== undefined;
}

export function isDeprecated(feature: string): boolean {
  const f = WEBGPU_MATURITY.find(f => f.name === feature);
  return f?.maturity === 'deprecated' || f?.maturity === 'removed';
}

export function getAlternative(feature: string): string | undefined {
  const f = WEBGPU_MATURITY.find(f => f.name === feature);
  return f?.alternative;
}

// --- Migration checklist ---

export const MIGRATION_CHECKLIST = [
  'Replace WebGLRenderer with WebGPURenderer',
  'Convert ShaderMaterial to TSL NodeMaterial',
  'Replace onBeforeCompile with TSL nodes',
  'Update outputColorSpace (no sRGBEncoding)',
  'Replace Geometry with BufferGeometry',
  'Add forceWebGL: true for fallback during dev',
  'Test on browsers without WebGPU',
  'Update compute shaders to WGSL if using custom',
];
