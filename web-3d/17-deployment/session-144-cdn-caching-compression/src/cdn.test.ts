import { describe, it, expect } from 'vitest';
import { getCacheHeaders, cdnUrl, shouldUseCDN, estimateCompression, recommendCacheStrategy, ASSET_TYPES, NGINX_CONFIG } from './cdn.js';

describe('asset types', () => {
  it('has GLB type', () => {
    expect(ASSET_TYPES['.glb'].mimeType).toBe('model/gltf-binary');
    expect(ASSET_TYPES['.glb'].cacheStrategy).toBe('immutable');
  });
  it('has KTX2 type', () => {
    expect(ASSET_TYPES['.ktx2'].mimeType).toBe('image/ktx2');
  });
  it('HTML is no-cache', () => {
    expect(ASSET_TYPES['.html'].cacheStrategy).toBe('no-cache');
  });
});

describe('cache headers', () => {
  it('immutable for hashed assets', () => {
    const headers = getCacheHeaders('/assets/main.abc123.js', true);
    expect(headers['Cache-Control']).toContain('immutable');
    expect(headers['Cache-Control']).toContain('31536000');
  });
  it('revalidate for unhashed JS', () => {
    const headers = getCacheHeaders('/assets/main.js', false);
    expect(headers['Cache-Control']).toContain('revalidate');
  });
  it('no-cache for HTML', () => {
    const headers = getCacheHeaders('/index.html', false);
    expect(headers['Cache-Control']).toContain('no-cache');
  });
});

describe('CDN URL', () => {
  it('generates CDN URL', () => {
    const url = cdnUrl('/models/chair.glb', 'https://cdn.example.com', 'v1');
    expect(url).toBe('https://cdn.example.com/models/chair.glb?v=v1');
  });
});

describe('CDN recommendation', () => {
  it('uses CDN for large optimized assets', () => {
    expect(shouldUseCDN(ASSET_TYPES['.glb'], 100 * 1024)).toBe(true);
  });
  it('skips CDN for small files', () => {
    expect(shouldUseCDN(ASSET_TYPES['.glb'], 5 * 1024)).toBe(false);
  });
});

describe('compression', () => {
  it('brotli is better than gzip', () => {
    expect(estimateCompression(1000, 'brotli')).toBeLessThan(estimateCompression(1000, 'gzip'));
  });
});

describe('cache strategy', () => {
  it('recommends immutable for hashed', () => {
    expect(recommendCacheStrategy('/main.abc.js', true)).toBe('immutable');
  });
  it('recommends based on extension', () => {
    expect(recommendCacheStrategy('/model.glb', false)).toBe('immutable');
    expect(recommendCacheStrategy('/index.html', false)).toBe('no-cache');
  });
});

describe('nginx config', () => {
  it('has GLB location', () => {
    expect(NGINX_CONFIG).toContain('glb');
    expect(NGINX_CONFIG).toContain('immutable');
  });
  it('has compression enabled', () => {
    expect(NGINX_CONFIG).toContain('gzip on');
    expect(NGINX_CONFIG).toContain('brotli on');
  });
});
