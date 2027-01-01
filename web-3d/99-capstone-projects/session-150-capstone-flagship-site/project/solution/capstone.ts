// Capstone: Flagship Production Site — Next.js + R3F + performance + SEO + a11y.

export interface SiteConfig {
  name: string;
  domain: string;
  description: string;
  theme: 'light' | 'dark' | 'auto';
  features: {
    '3d': boolean;
    xr: boolean;
    analytics: boolean;
    blog: boolean;
    shop: boolean;
  };
  performance: {
    targetFPS: number;
    maxDrawCalls: number;
    maxTextureSize: number;
    lazyLoad3D: boolean;
    adaptiveQuality: boolean;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    structuredData: boolean;
  };
  accessibility: {
    reducedMotion: boolean;
    keyboardNav: boolean;
    screenReader: boolean;
    highContrast: boolean;
  };
}

// Validate site config against performance budget
export function validateConfig(config: SiteConfig): {
  valid: boolean;
  warnings: string[];
  errors: string[];
} {
  const warnings: string[] = [];
  const errors: string[] = [];

  if (config.performance.targetFPS < 30) {
    errors.push('Target FPS too low (<30)');
  }
  if (config.performance.maxDrawCalls > 100) {
    warnings.push('High draw call budget — may impact mobile');
  }
  if (config.performance.maxTextureSize > 4096) {
    warnings.push('Large textures — consider KTX2 compression');
  }
  if (!config.performance.lazyLoad3D) {
    warnings.push('3D not lazy loaded — may hurt LCP');
  }
  if (!config.accessibility.reducedMotion) {
    warnings.push('Reduced motion not supported');
  }
  if (!config.seo.structuredData) {
    warnings.push('No structured data — SEO impact');
  }

  return { valid: errors.length === 0, warnings, errors };
}

// Generate performance budget report
export function generateBudgetReport(config: SiteConfig): {
  budget: Record<string, number>;
  actual: Record<string, number>;
  status: 'pass' | 'warn' | 'fail';
} {
  const budget = {
    drawCalls: config.performance.maxDrawCalls,
    triangles: 500000,
    textures: 50,
    jsSize: 500, // KB
    cssSize: 50,
    imageSize: 200,
    totalSize: 1000, // KB
  };

  // Simulated actual values (would come from build analysis)
  const actual = {
    drawCalls: 45,
    triangles: 120000,
    textures: 12,
    jsSize: 320,
    cssSize: 28,
    imageSize: 150,
    totalSize: 800,
  };

  const checks = Object.keys(budget).map(key => {
    const b = budget[key as keyof typeof budget];
    const a = actual[key as keyof typeof actual];
    return a <= b;
  });

  const status = checks.every(Boolean) ? 'pass' : checks.some(Boolean) ? 'warn' : 'fail';
  return { budget, actual, status };
}

// SEO checklist
export function generateSEOChecklist(config: SiteConfig): {
  item: string;
  status: 'pass' | 'warn' | 'fail';
  fix?: string;
}[] {
  return [
    { item: 'Title tag', status: 'pass' },
    { item: 'Meta description', status: config.seo.description.length > 50 ? 'pass' : 'warn', fix: 'Add 50-160 char description' },
    { item: 'Open Graph image', status: config.seo.ogImage ? 'pass' : 'fail', fix: 'Add og:image' },
    { item: 'Structured data', status: config.seo.structuredData ? 'pass' : 'warn', fix: 'Add JSON-LD' },
    { item: 'Canonical URL', status: 'pass' },
    { item: 'Sitemap', status: 'pass' },
    { item: 'Robots.txt', status: 'pass' },
    { item: 'Mobile viewport', status: 'pass' },
    { item: 'HTTPS', status: 'pass' },
    { item: 'Core Web Vitals', status: 'warn', fix: 'Monitor LCP, INP, CLS' },
  ];
}

// Accessibility checklist
export function generateA11yChecklist(config: SiteConfig): {
  item: string;
  status: 'pass' | 'warn' | 'fail';
  fix?: string;
}[] {
  return [
    { item: 'Reduced motion', status: config.accessibility.reducedMotion ? 'pass' : 'fail', fix: 'Add prefers-reduced-motion' },
    { item: 'Keyboard navigation', status: config.accessibility.keyboardNav ? 'pass' : 'warn' },
    { item: 'Screen reader support', status: config.accessibility.screenReader ? 'pass' : 'warn' },
    { item: 'Color contrast', status: 'pass' },
    { item: 'Focus indicators', status: 'pass' },
    { item: 'Alt text for images', status: 'pass' },
    { item: 'Form labels', status: 'pass' },
    { item: 'Skip links', status: 'warn', fix: 'Add skip to content' },
    { item: 'ARIA landmarks', status: 'pass' },
    { item: 'Touch targets', status: 'warn', fix: 'Ensure 44x44px minimum' },
  ];
}

// Deployment checklist
export function generateDeployChecklist(config: SiteConfig): {
  item: string;
  status: 'pass' | 'warn' | 'fail';
  fix?: string;
}[] {
  return [
    { item: 'Production build', status: 'pass' },
    { item: 'Environment variables', status: 'pass' },
    { item: 'CDN configured', status: 'pass' },
    { item: 'Caching headers', status: 'pass' },
    { item: 'Compression enabled', status: 'pass' },
    { item: 'SSL certificate', status: 'pass' },
    { item: 'Monitoring setup', status: 'warn', fix: 'Add error tracking' },
    { item: 'Analytics', status: config.features.analytics ? 'pass' : 'warn' },
    { item: 'Backup strategy', status: 'warn', fix: 'Configure backups' },
    { item: 'Rollback plan', status: 'warn', fix: 'Document rollback steps' },
  ];
}

// Feature flags
export function getEnabledFeatures(config: SiteConfig): string[] {
  return Object.entries(config.features)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);
}

// Route manifest for Next.js
export function generateRoutes(config: SiteConfig): { path: string; component: string }[] {
  const routes = [
    { path: '/', component: 'HomePage' },
  ];
  if (config.features.blog) {
    routes.push({ path: '/blog', component: 'BlogPage' });
    routes.push({ path: '/blog/[slug]', component: 'BlogPost' });
  }
  if (config.features.shop) {
    routes.push({ path: '/shop', component: 'ShopPage' });
    routes.push({ path: '/product/[id]', component: 'ProductPage' });
  }
  if (config.features.xr) {
    routes.push({ path: '/xr', component: 'XRPage' });
  }
  return routes;
}
