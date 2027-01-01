// SEO for 3D sites — HTML content alongside canvas, structured data,
// metadata, LCP/INP optimization for canvas-heavy pages.

export interface SEOAudit {
  hasTitle: boolean;
  hasDescription: boolean;
  hasCanonical: boolean;
  hasOgTags: boolean;
  hasStructuredData: boolean;
  hasSemanticHTML: boolean;
  hasTextAlternative: boolean;
  hasSitemap: boolean;
  hasRobotsTxt: boolean;
  pageWeight: number; // KB
  lcpElement: 'canvas' | 'html' | 'image';
}

export interface AuditResult {
  score: number; // 0-100
  issues: string[];
  suggestions: string[];
}

export function auditSEO(audit: SEOAudit): AuditResult {
  const issues: string[] = [];
  const suggestions: string[] = [];
  let score = 100;

  if (!audit.hasTitle) { issues.push('Missing <title>'); score -= 15; }
  if (!audit.hasDescription) { issues.push('Missing meta description'); score -= 10; }
  if (!audit.hasCanonical) { suggestions.push('Add canonical URL'); score -= 5; }
  if (!audit.hasOgTags) { issues.push('Missing Open Graph tags'); score -= 10; }
  if (!audit.hasStructuredData) { suggestions.push('Add JSON-LD structured data'); score -= 10; }
  if (!audit.hasSemanticHTML) { issues.push('Canvas-only content — no semantic HTML'); score -= 15; }
  if (!audit.hasTextAlternative) { issues.push('No text alternative for 3D content'); score -= 10; }
  if (!audit.hasSitemap) { suggestions.push('Add sitemap.xml'); score -= 5; }
  if (!audit.hasRobotsTxt) { suggestions.push('Add robots.txt'); score -= 5; }

  // Page weight
  if (audit.pageWeight > 3000) { issues.push(`Page too heavy: ${audit.pageWeight}KB`); score -= 15; }
  else if (audit.pageWeight > 1000) { suggestions.push(`Consider reducing page weight: ${audit.pageWeight}KB`); score -= 5; }

  // LCP element
  if (audit.lcpElement === 'canvas') {
    issues.push('LCP is canvas — not indexable, slow to render');
    score -= 10;
  }

  return { score: Math.max(0, score), issues, suggestions };
}

// Generate JSON-LD structured data for a product page
export function productStructuredData(product: {
  name: string; description: string; image: string; price: number; currency: string; sku: string;
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    sku: product.sku,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: product.currency,
      availability: 'https://schema.org/InStock',
    },
  };
}

// Generate meta tags for a 3D product page
export function generateMetaTags(page: {
  title: string; description: string; image: string; url: string; type?: string;
}): string {
  const type = page.type || 'website';
  return `
<title>${page.title}</title>
<meta name="description" content="${page.description}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:image" content="${page.image}">
<meta property="og:url" content="${page.url}">
<meta property="og:type" content="${type}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${page.title}">
<meta name="twitter:description" content="${page.description}">
<meta name="twitter:image" content="${page.image}">
<link rel="canonical" href="${page.url}">
`.trim();
}

// HTML fallback content for canvas
export function canvasFallback(content: {
  title: string; description: string; items: { name: string; description: string }[];
}): string {
  const items = content.items.map(item =>
    `<li><strong>${item.name}</strong>: ${item.description}</li>`
  ).join('\n');
  return `
<div class="canvas-fallback" aria-label="${content.title}">
  <h2>${content.title}</h2>
  <p>${content.description}</p>
  <ul>${items}</ul>
</div>
<noscript>
  <p>This interactive 3D experience requires JavaScript. ${content.description}</p>
</noscript>
`.trim();
}

// Preload critical 3D assets
export function preloadTags(assets: { href: string; as: string; type?: string }[]): string {
  return assets.map(a =>
    `<link rel="preload" href="${a.href}" as="${a.as}"${a.type ? ` type="${a.type}"` : ''}>`
  ).join('\n');
}
