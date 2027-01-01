import { describe, it, expect } from 'vitest';
import {
  AFRAME_SCENE, AFRAME_COMPONENT, MODEL_VIEWER, MODEL_VIEWER_VARIANTS,
  SIMPLE_3D_TOOLS, USE_CASES, MODEL_VIEWER_EVENTS,
  AFRAME_VS_MODELVIEWER,
} from './simple3d';

describe('aframe & model-viewer', () => {
  it('A-Frame scene has required elements', () => {
    expect(AFRAME_SCENE).toContain('<a-scene>');
    expect(AFRAME_SCENE).toContain('a-camera');
    expect(AFRAME_SCENE).toContain('a-box');
    expect(AFRAME_SCENE).toContain('a-sphere');
    expect(AFRAME_SCENE).toContain('gltf-model');
    expect(AFRAME_SCENE).toContain('a-sky');
  });

  it('A-Frame component is valid', () => {
    expect(AFRAME_COMPONENT).toContain('AFRAME.registerComponent');
    expect(AFRAME_COMPONENT).toContain('tick');
    expect(AFRAME_COMPONENT).toContain('schema');
  });

  it('model-viewer has camera controls', () => {
    expect(MODEL_VIEWER).toContain('camera-controls');
    expect(MODEL_VIEWER).toContain('auto-rotate');
    expect(MODEL_VIEWER).toContain('.glb');
  });

  it('model-viewer variants work', () => {
    expect(MODEL_VIEWER_VARIANTS).toContain('variant-name');
    expect(MODEL_VIEWER_VARIANTS).toContain('variant-swatch');
  });

  it('simple 3D tools comparison covers all', () => {
    const names = SIMPLE_3D_TOOLS.map(t => t.name);
    expect(names).toContain('A-Frame');
    expect(names).toContain('<model-viewer>');
    expect(names).toContain('Spline');
    expect(names).toContain('Three.js');
  });

  it('model-viewer has lowest learning curve', () => {
    const mv = SIMPLE_3D_TOOLS.find(t => t.name === '<model-viewer>');
    expect(mv?.learningCurve).toBe('low');
    expect(mv?.bundleSize).toContain('200KB');
  });

  it('aframe has WebXR', () => {
    const af = SIMPLE_3D_TOOLS.find(t => t.name === 'A-Frame');
    expect(af?.webxr).toBe(true);
  });

  it('use cases cover common scenarios', () => {
    const scenarios = USE_CASES.map(u => u.scenario);
    expect(scenarios.some(s => s.toLowerCase().includes('e-commerce'))).toBe(true);
    expect(scenarios.some(s => s.includes('VR'))).toBe(true);
    expect(scenarios.some(s => s.toLowerCase().includes('blog'))).toBe(true);
  });

  it('model-viewer recommended for e-commerce', () => {
    const rec = USE_CASES.find(u => u.scenario.toLowerCase().includes('e-commerce'));
    expect(rec?.tool).toBe('model-viewer');
  });

  it('aframe recommended for VR prototype', () => {
    const rec = USE_CASES.find(u => u.scenario.includes('VR prototype'));
    expect(rec?.tool).toBe('aframe');
  });

  it('model-viewer events are comprehensive', () => {
    expect(MODEL_VIEWER_EVENTS).toContain('load');
    expect(MODEL_VIEWER_EVENTS).toContain('camera-change');
    expect(MODEL_VIEWER_EVENTS).toContain('click');
  });

  it('aframe vs model-viewer comparison', () => {
    expect(AFRAME_VS_MODELVIEWER.complexity.aframe).toBe('medium');
    expect(AFRAME_VS_MODELVIEWER.complexity.modelViewer).toBe('low');
    expect(AFRAME_VS_MODELVIEWER.flexibility.aframe).toBe('high');
  });
});
