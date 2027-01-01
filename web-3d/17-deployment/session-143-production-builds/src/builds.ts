// Production builds — Vite/Next.js config, bundle analysis, asset optimization.

export interface BuildConfig {
  target: 'vite' | 'nextjs' | 'webpack';
  minify: boolean;
  sourcemap: boolean;
  compression: 'gzip' | 'brotli' | 'none';
  codeSplitting: boolean;
  treeShaking: boolean;
}

export interface BundleAnalysis {
  totalSize: number; // KB
  jsSize: number;
  cssSize: number;
  assetSize: number;
  chunks: { name: string; size: number }[];
  largestChunk: string;
  warnings: string[];
}

// Default production config for Vite
export function viteProductionConfig(): BuildConfig {
  return {
    target: 'vite',
    minify: true,
    sourcemap: false, // production: no sourcemaps
    compression: 'brotli',
    codeSplitting: true,
    treeShaking: true,
  };
}

// Vite config snippet
export const VITE_CONFIG = `
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  build: {
    target: 'es2020',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
  plugins: [
    visualizer({ open: true, gzipSize: true, brotliSize: true }),
  ],
});
`;

// Analyze bundle
export function analyzeBundle(files: { name: string; size: number; type: 'js' | 'css' | 'asset' }[]): BundleAnalysis {
  const jsSize = files.filter(f => f.type === 'js').reduce((s, f) => s + f.size, 0);
  const cssSize = files.filter(f => f.type === 'css').reduce((s, f) => s + f.size, 0);
  const assetSize = files.filter(f => f.type === 'asset').reduce((s, f) => s + f.size, 0);
  const totalSize = jsSize + cssSize + assetSize;

  const chunks = files.map(f => ({ name: f.name, size: f.size }));
  const largestChunk = chunks.sort((a, b) => b.size - a.size)[0]?.name || 'none';

  const warnings: string[] = [];
  if (jsSize > 500) warnings.push(`JS bundle too large: ${jsSize}KB (target < 500KB)`);
  if (totalSize > 2000) warnings.push(`Total bundle too large: ${totalSize}KB`);
  if (chunks.length > 20) warnings.push(`Too many chunks: ${chunks.length} (consider merging)`);

  return { totalSize, jsSize, cssSize, assetSize, chunks, largestChunk, warnings };
}

// Code splitting strategy
export interface ChunkStrategy {
  name: string;
  modules: string[];
  priority: 'high' | 'medium' | 'low';
}

export function recommendChunks(entryPoints: string[]): ChunkStrategy[] {
  const strategies: ChunkStrategy[] = [];

  // Three.js is heavy — separate chunk
  if (entryPoints.some(e => e.includes('three'))) {
    strategies.push({ name: 'three', modules: ['three', '@react-three/fiber'], priority: 'high' });
  }

  // React vendor
  if (entryPoints.some(e => e.includes('react'))) {
    strategies.push({ name: 'vendor', modules: ['react', 'react-dom'], priority: 'high' });
  }

  // App code
  strategies.push({ name: 'app', modules: entryPoints.filter(e => !e.includes('node_modules')), priority: 'medium' });

  return strategies;
}

// Asset optimization checklist
export const ASSET_CHECKLIST = [
  'Compress images (WebP/AVIF)',
  'Use KTX2 for textures',
  'Draco/Meshopt for 3D models',
  'Lazy load non-critical assets',
  'Preload critical assets',
  'Use CDN for static assets',
  'Set proper cache headers',
  'Enable brotli compression',
];

// Build size targets
export const SIZE_TARGETS = {
  js: 500,      // KB
  css: 50,      // KB
  total: 2000,  // KB
  assets: 5000, // KB
};

// Check if build meets targets
export function checkBuildTargets(analysis: BundleAnalysis): { passed: boolean; failures: string[] } {
  const failures: string[] = [];
  if (analysis.jsSize > SIZE_TARGETS.js) failures.push(`JS: ${analysis.jsSize}KB > ${SIZE_TARGETS.js}KB`);
  if (analysis.cssSize > SIZE_TARGETS.css) failures.push(`CSS: ${analysis.cssSize}KB > ${SIZE_TARGETS.css}KB`);
  if (analysis.totalSize > SIZE_TARGETS.total) failures.push(`Total: ${analysis.totalSize}KB > ${SIZE_TARGETS.total}KB`);
  if (analysis.assetSize > SIZE_TARGETS.assets) failures.push(`Assets: ${analysis.assetSize}KB > ${SIZE_TARGETS.assets}KB`);
  return { passed: failures.length === 0, failures };
}
