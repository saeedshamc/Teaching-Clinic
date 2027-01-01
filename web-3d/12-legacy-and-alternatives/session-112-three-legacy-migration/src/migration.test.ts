import { describe, it, expect } from 'vitest';
import {
  MIGRATION_RULES, scanForLegacy, autoFix, generateMigrationGuide,
} from './migration';

describe('three.js legacy migration', () => {
  it('detects WebGLRenderer usage', () => {
    const code = 'const r = new THREE.WebGLRenderer();';
    const report = scanForLegacy(code);
    expect(report.issues).toHaveLength(1);
    expect(report.issues[0].rule.deprecated).toBe('THREE.WebGLRenderer');
    expect(report.summary.deprecated).toBe(1);
  });

  it('detects sRGBEncoding as breaking', () => {
    const code = 'renderer.outputEncoding = THREE.sRGBEncoding;';
    const report = scanForLegacy(code);
    expect(report.issues.some(i => i.rule.severity === 'breaking')).toBe(true);
  });

  it('detects ShaderMaterial as deprecated', () => {
    const code = 'const mat = new THREE.ShaderMaterial({ uniforms: {} });';
    const report = scanForLegacy(code);
    expect(report.issues[0].rule.deprecated).toBe('THREE.ShaderMaterial');
  });

  it('detects Geometry as breaking', () => {
    const code = 'const geo = new THREE.Geometry();';
    const report = scanForLegacy(code);
    expect(report.issues.some(i => i.rule.deprecated === 'THREE.Geometry')).toBe(true);
  });

  it('detects onBeforeCompile', () => {
    const code = 'material.onBeforeCompile = (shader) => { };';
    const report = scanForLegacy(code);
    expect(report.issues[0].rule.deprecated).toBe('material.onBeforeCompile');
  });

  it('detects JSONLoader as breaking', () => {
    const code = 'const loader = new THREE.JSONLoader();';
    const report = scanForLegacy(code);
    expect(report.issues.some(i => i.rule.deprecated === 'THREE.JSONLoader')).toBe(true);
  });

  it('detects THREE.Math.degToRad', () => {
    const code = 'const rad = THREE.Math.degToRad(45);';
    const report = scanForLegacy(code);
    expect(report.issues[0].rule.deprecated).toBe('THREE.Math.degToRad');
  });

  it('multiple issues in one file', () => {
    const code = `
      const renderer = new THREE.WebGLRenderer();
      renderer.outputEncoding = THREE.sRGBEncoding;
      const mat = new THREE.ShaderMaterial({});
    `;
    const report = scanForLegacy(code);
    // WebGLRenderer(1) + outputEncoding+sRGBEncoding(2) + ShaderMaterial(1) = 4
    expect(report.summary.total).toBe(4);
    expect(report.summary.breaking).toBe(2); // outputEncoding + sRGBEncoding
    expect(report.summary.deprecated).toBe(2); // WebGLRenderer + ShaderMaterial
  });

  it('clean code has no issues', () => {
    const code = `
      import * as THREE from 'three/webgpu';
      const renderer = new THREE.WebGPURenderer();
      const mat = new THREE.MeshStandardNodeMaterial();
    `;
    const report = scanForLegacy(code);
    expect(report.summary.total).toBe(0);
  });

  it('autoFix handles safe replacements', () => {
    const code = 'THREE.Math.degToRad(45); renderer.outputEncoding = x;';
    const result = autoFix(code);
    expect(result.code).toContain('THREE.MathUtils.degToRad');
    expect(result.code).toContain('renderer.outputColorSpace');
    expect(result.fixes).toBeGreaterThan(0);
  });

  it('autoFix does not touch unsafe patterns', () => {
    const code = 'new THREE.WebGLRenderer(); new THREE.ShaderMaterial({});';
    const result = autoFix(code);
    expect(result.code).toContain('WebGLRenderer'); // unchanged
    expect(result.code).toContain('ShaderMaterial'); // unchanged
  });

  it('generates migration guide', () => {
    const code = 'const r = new THREE.WebGLRenderer(); renderer.outputEncoding = THREE.sRGBEncoding;';
    const report = scanForLegacy(code);
    const guide = generateMigrationGuide(report);
    expect(guide).toContain('Migration Guide');
    expect(guide).toContain('Total issues: 3');
    expect(guide).toContain('WebGPURenderer');
    expect(guide).toContain('outputColorSpace');
  });

  it('migration rules cover major changes', () => {
    const deprecated = MIGRATION_RULES.map(r => r.deprecated);
    expect(deprecated).toContain('THREE.WebGLRenderer');
    expect(deprecated).toContain('sRGBEncoding');
    expect(deprecated).toContain('THREE.Geometry');
    expect(deprecated).toContain('THREE.JSONLoader');
  });
});
