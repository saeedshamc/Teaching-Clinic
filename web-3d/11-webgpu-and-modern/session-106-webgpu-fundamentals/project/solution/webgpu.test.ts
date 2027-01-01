import { describe, it, expect } from 'vitest';
import {
  WEBGPU_FEATURES, isFeatureStable,
  detectWebGPU, GPUAdapterManager, GPUDeviceManager,
  WGSL_HELLO, WGSL_COMPUTE, WEBGPU_VS_WEBGL,
} from './webgpu';

describe('webgpu fundamentals', () => {
  it('detects no navigator.gpu', () => {
    const r = detectWebGPU({});
    expect(r.supported).toBe(false);
    expect(r.reason).toContain('navigator.gpu');
  });

  it('detects navigator.gpu present', () => {
    const r = detectWebGPU({ navigator: { gpu: {} } });
    expect(r.supported).toBe(true);
  });

  it('feature list has stable and experimental', () => {
    expect(WEBGPU_FEATURES.length).toBeGreaterThan(10);
    expect(WEBGPU_FEATURES.some(f => f.stage === 'stable')).toBe(true);
    expect(WEBGPU_FEATURES.some(f => f.stage === 'experimental')).toBe(true);
  });

  it('isFeatureStable works', () => {
    expect(isFeatureStable('texture-compression-bc')).toBe(true);
    expect(isFeatureStable('ray-tracing')).toBe(false);
    expect(isFeatureStable('nonexistent')).toBe(false);
  });

  it('adapter manager requests and exposes features/limits', async () => {
    const mgr = new GPUAdapterManager();
    const adapter = await mgr.requestAdapter();
    expect(adapter).not.toBeNull();
    expect(mgr.state).toBe('ready');
    expect(mgr.hasFeature('texture-compression-bc')).toBe(true);
    expect(mgr.getLimit('maxTextureDimension2D')).toBe(8192);
  });

  it('device manager rejects unsupported features', async () => {
    const adapter = new GPUAdapterManager();
    await adapter.requestAdapter();
    const device = new GPUDeviceManager();
    const d = await device.requestDevice(adapter, ['ray-tracing']); // experimental
    expect(d).toBeNull();
  });

  it('device manager accepts supported features', async () => {
    const adapter = new GPUAdapterManager();
    await adapter.requestAdapter();
    const device = new GPUDeviceManager();
    const d = await device.requestDevice(adapter, ['texture-compression-bc']);
    expect(d).not.toBeNull();
    expect(d!.features.has('texture-compression-bc')).toBe(true);
  });

  it('device lost tracking', async () => {
    const adapter = new GPUAdapterManager();
    await adapter.requestAdapter();
    const device = new GPUDeviceManager();
    await device.requestDevice(adapter);
    device.onDeviceLost('destroyed');
    expect(device.lost).toBe(true);
    expect(device.getLostReason()).toBe('destroyed');
  });

  it('WGSL shaders are valid strings', () => {
    expect(WGSL_HELLO).toContain('@vertex');
    expect(WGSL_HELLO).toContain('@fragment');
    expect(WGSL_HELLO).toContain('fn vs_main');
    expect(WGSL_COMPUTE).toContain('@compute');
    expect(WGSL_COMPUTE).toContain('@workgroup_size');
  });

  it('API comparison covers key differences', () => {
    const aspects = WEBGPU_VS_WEBGL.map(c => c.aspect);
    expect(aspects).toContain('Shader language');
    expect(aspects).toContain('Compute');
    expect(aspects).toContain('Pipeline');
  });
});
