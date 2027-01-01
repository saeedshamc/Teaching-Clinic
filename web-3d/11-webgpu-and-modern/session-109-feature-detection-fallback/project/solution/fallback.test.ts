import { describe, it, expect } from 'vitest';
import {
  detectCapabilities, chooseBackend, adaptSceneForTier,
  RendererFallback, optimalDPR,
  type GPUCapabilities,
} from './fallback';

const mockCaps = (over: Partial<GPUCapabilities> = {}): GPUCapabilities => ({
  webgpu: false, webgl2: false, webgl1: false,
  webgpuFeatures: new Set(),
  maxTextureSize: 0, maxSamples: 0,
  floatTextures: false, instancing: false, sRGB: false,
  ...over,
});

describe('feature detection & fallback', () => {
  it('detects no GPU capabilities in empty env', () => {
    const caps = detectCapabilities({});
    expect(caps.webgpu).toBe(false);
    expect(caps.webgl2).toBe(false);
    expect(caps.webgl1).toBe(false);
  });

  it('detects navigator.gpu', () => {
    const caps = detectCapabilities({ navigator: { gpu: {} } });
    expect(caps.webgpu).toBe(true);
  });

  it('detects WebGL2 context', () => {
    const fakeCanvas = {
      getContext: (type: string) => {
        if (type === 'webgl2') {
          return {
            MAX_TEXTURE_SIZE: 0x0D33,
            MAX_SAMPLES: 0x8D57,
            getParameter: (p: number) => p === 0x0D33 ? 16384 : p === 0x8D57 ? 4 : 0,
            getExtension: () => ({}),
          };
        }
        return null;
      },
    };
    const caps = detectCapabilities({ document: { createElement: () => fakeCanvas } });
    expect(caps.webgl2).toBe(true);
    expect(caps.maxTextureSize).toBe(16384);
    expect(caps.maxSamples).toBe(4);
  });

  it('chooses webgpu when available', () => {
    const caps = mockCaps({ webgpu: true, webgl2: true });
    const choice = chooseBackend(caps);
    expect(choice.backend).toBe('webgpu');
    expect(choice.tier).toBe('high');
    expect(choice.features.has('compute')).toBe(true);
  });

  it('falls back to webgl2 when no webgpu', () => {
    const caps = mockCaps({ webgl2: true, maxTextureSize: 8192, floatTextures: true, instancing: true, maxSamples: 4 });
    const choice = chooseBackend(caps);
    expect(choice.backend).toBe('webgl2');
    expect(choice.tier).toBe('medium');
    expect(choice.features.has('instancing')).toBe(true);
    expect(choice.features.has('msaa')).toBe(true);
  });

  it('falls back to webgl1', () => {
    const caps = mockCaps({ webgl1: true });
    const choice = chooseBackend(caps);
    expect(choice.backend).toBe('webgl1');
    expect(choice.tier).toBe('low');
  });

  it('falls back to canvas2d when nothing', () => {
    const caps = mockCaps();
    const choice = chooseBackend(caps);
    expect(choice.backend).toBe('canvas2d');
    expect(choice.tier).toBe('minimal');
    expect(choice.warnings.length).toBeGreaterThan(0);
  });

  it('respects minimum tier requirement', () => {
    const caps = mockCaps({ webgl1: true });
    const choice = chooseBackend(caps, { minTier: 'medium' });
    expect(choice.backend).toBe('none');
  });

  it('warns on missing required features', () => {
    const caps = mockCaps({ webgl2: true, maxTextureSize: 4096 });
    const choice = chooseBackend(caps, { requireFloatTextures: true });
    expect(choice.warnings).toContain('float textures not supported');
  });

  it('adapts scene complexity to tier', () => {
    const scene = {
      objects: [
        { id: 'a', complexity: 'simple' as const },
        { id: 'b', complexity: 'medium' as const },
        { id: 'c', complexity: 'complex' as const },
      ],
    };
    const low = adaptSceneForTier(scene, 'low');
    expect(low.objects).toHaveLength(1);
    expect(low.objects[0].id).toBe('a');

    const high = adaptSceneForTier(scene, 'high');
    expect(high.objects).toHaveLength(3);
  });

  it('fallback chain tries webgpu then webgl2', async () => {
    const caps = mockCaps({ webgpu: true, webgl2: true });
    const fb = new RendererFallback(caps);
    const choice = await fb.init();
    expect(choice.backend).toBe('webgpu');
    expect(fb.getAttempts()).toEqual(['webgpu']);
  });

  it('fallback chain skips webgpu if unavailable', async () => {
    const caps = mockCaps({ webgl2: true, maxTextureSize: 8192 });
    const fb = new RendererFallback(caps);
    const choice = await fb.init();
    expect(choice.backend).toBe('webgl2');
    expect(fb.getAttempts()).toEqual(['webgl2']);
  });

  it('optimalDPR caps by tier', () => {
    expect(optimalDPR('high', 3)).toBe(2);
    expect(optimalDPR('medium', 3)).toBe(1.5);
    expect(optimalDPR('low', 3)).toBe(1);
    expect(optimalDPR('minimal', 3)).toBe(1);
  });
});
