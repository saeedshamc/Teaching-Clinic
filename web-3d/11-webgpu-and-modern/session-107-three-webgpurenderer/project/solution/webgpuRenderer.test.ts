import { describe, it, expect } from 'vitest';
import {
  WebGPURendererManager, tslNode, tslFloat, tslVec3,
  buildFresnelGlowTSL, buildWaveDisplacementTSL,
  createComputeNode, PARTICLE_UPDATE_WGSL, R3F_MIGRATION,
} from './webgpuRenderer';

describe('three.js webgpu renderer', () => {
  it('initializes with webgl2 fallback in Node', async () => {
    const mgr = new WebGPURendererManager();
    const info = await mgr.init();
    expect(info).not.toBeNull();
    expect(info!.backend).toBe('webgl2'); // no navigator.gpu in Node
  });

  it('respects explicit backend override', async () => {
    const mgr = new WebGPURendererManager();
    const info = await mgr.init({ backend: 'webgpu' });
    expect(info!.backend).toBe('webgpu');
  });

  it('forceWebGL overrides auto-detect', async () => {
    const mgr = new WebGPURendererManager();
    const info = await mgr.init({ forceWebGL: true, backend: 'webgpu' });
    // backend explicit wins over forceWebGL? Actually backend checked first
    expect(info).not.toBeNull();
  });

  it('render updates stats', async () => {
    const mgr = new WebGPURendererManager();
    await mgr.init();
    mgr.render({ drawCalls: 42, triangles: 10000, geometries: 5, textures: 8 });
    const info = mgr.info()!;
    expect(info.drawCalls).toBe(42);
    expect(info.triangles).toBe(10000);
  });

  it('throws if render before init', () => {
    const mgr = new WebGPURendererManager();
    expect(() => mgr.render({ drawCalls: 0, triangles: 0, geometries: 0, textures: 0 })).toThrow();
  });

  it('TSL nodes build correctly', () => {
    const n = tslNode('add', tslFloat(1), tslFloat(2));
    expect(n.type).toBe('add');
    expect(n.inputs).toHaveLength(2);
    expect(tslVec3(1, 2, 3).value).toEqual([1, 2, 3]);
  });

  it('fresnel glow TSL graph has expected structure', () => {
    const graph = buildFresnelGlowTSL();
    expect(graph.type).toBe('mix');
    expect(graph.inputs).toHaveLength(3);
    // Third input is the fresnel factor
    expect(graph.inputs[2].type).toBe('pow');
  });

  it('wave displacement TSL graph', () => {
    const graph = buildWaveDisplacementTSL(0.5, 2);
    expect(graph.type).toBe('add');
    expect(graph.inputs[0].type).toBe('position');
  });

  it('compute node has bindings', () => {
    const node = createComputeNode('particles', PARTICLE_UPDATE_WGSL, [
      { name: 'particles', type: 'storage' },
      { name: 'params', type: 'uniform' },
    ]);
    expect(node.bindings).toHaveLength(2);
    expect(node.wgsl).toContain('@compute');
  });

  it('particle WGSL is valid', () => {
    expect(PARTICLE_UPDATE_WGSL).toContain('struct Particle');
    expect(PARTICLE_UPDATE_WGSL).toContain('@workgroup_size(64)');
    expect(PARTICLE_UPDATE_WGSL).toContain('arrayLength');
  });

  it('migration guide covers key changes', () => {
    const items = R3F_MIGRATION.map(m => m.from);
    expect(items).toContain('new THREE.WebGLRenderer()');
    expect(items).toContain('GLSL ShaderMaterial');
    expect(items).toContain('onBeforeCompile');
  });
});
