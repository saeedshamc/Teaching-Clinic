import { describe, it, expect } from 'vitest';
import { auditSEO, productStructuredData, generateMetaTags, canvasFallback, preloadTags, type SEOAudit } from './seo.js';

const goodAudit: SEOAudit = {
  hasTitle: true, hasDescription: true, hasCanonical: true, hasOgTags: true,
  hasStructuredData: true, hasSemanticHTML: true, hasTextAlternative: true,
  hasSitemap: true, hasRobotsTxt: true, pageWeight: 800, lcpElement: 'html',
};

describe('SEO audit', () => {
  it('perfect score for good audit', () => {
    const result = auditSEO(goodAudit);
    expect(result.score).toBe(100);
    expect(result.issues).toHaveLength(0);
  });
  it('penalizes missing title', () => {
    const result = auditSEO({ ...goodAudit, hasTitle: false });
    expect(result.score).toBeLessThan(100);
    expect(result.issues).toContain('Missing <title>');
  });
  it('penalizes canvas-only content', () => {
    const result = auditSEO({ ...goodAudit, hasSemanticHTML: false });
    expect(result.issues).toContain('Canvas-only content — no semantic HTML');
  });
  it('penalizes heavy pages', () => {
    const result = auditSEO({ ...goodAudit, pageWeight: 5000 });
    expect(result.issues.some(i => i.includes('too heavy'))).toBe(true);
  });
  it('penalizes canvas LCP', () => {
    const result = auditSEO({ ...goodAudit, lcpElement: 'canvas' });
    expect(result.issues.some(i => i.includes('LCP is canvas'))).toBe(true);
  });
});

describe('structured data', () => {
  it('generates product JSON-LD', () => {
    const data = productStructuredData({
      name: '3D Chair', description: 'Ergonomic chair', image: '/chair.jpg',
      price: 299, currency: 'USD', sku: 'CHAIR-001',
    });
    expect(data['@type']).toBe('Product');
    expect((data as any).offers.price).toBe(299);
  });
});

describe('meta tags', () => {
  it('generates complete meta tags', () => {
    const tags = generateMetaTags({
      title: 'My 3D Product', description: 'Interactive 3D viewer',
      image: '/og.jpg', url: 'https://example.com/product',
    });
    expect(tags).toContain('<title>My 3D Product</title>');
    expect(tags).toContain('og:title');
    expect(tags).toContain('canonical');
    expect(tags).toContain('twitter:card');
  });
});

describe('canvas fallback', () => {
  it('generates accessible fallback', () => {
    const html = canvasFallback({
      title: '3D Product Viewer',
      description: 'Interactive 3D experience',
      items: [{ name: 'Red', description: 'Matte finish' }, { name: 'Blue', description: 'Gloss finish' }],
    });
    expect(html).toContain('canvas-fallback');
    expect(html).toContain('Red');
    expect(html).toContain('<noscript>');
  });
});

describe('preload tags', () => {
  it('generates preload links', () => {
    const tags = preloadTags([
      { href: '/model.glb', as: 'fetch', type: 'model/gltf-binary' },
      { href: '/texture.ktx2', as: 'image' },
    ]);
    expect(tags).toContain('rel="preload"');
    expect(tags).toContain('model.glb');
    expect(tags).toContain('texture.ktx2');
  });
});
