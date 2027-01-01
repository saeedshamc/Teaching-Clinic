// Capstone: Immersive Scroll-Driven 3D Landing Page
// Combines: scroll storytelling, performance, SEO, accessibility, fallbacks.

export interface LandingSection {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  scrollTrigger: number; // 0-1
  camera: {
    position: { x: number; y: number; z: number };
    target: { x: number; y: number; z: number };
    fov?: number;
  };
  animation?: {
    type: 'fade' | 'slide' | 'scale' | 'rotate';
    duration: number;
  };
  model?: string; // GLB URL
}

export interface LandingPage {
  title: string;
  description: string;
  sections: LandingSection[];
  hero: {
    headline: string;
    subtitle: string;
    ctaText: string;
    ctaUrl: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
    structuredData: object;
  };
  performance: {
    budget: { js: number; css: number; total: number };
    lazyLoad: boolean;
    compression: 'brotli' | 'gzip';
  };
  accessibility: {
    reducedMotion: boolean;
    keyboardNav: boolean;
    textAlternative: string;
  };
}

// Generate a complete landing page config
export function createLandingPage(): LandingPage {
  return {
    title: 'Immersive 3D Experience',
    description: 'A scroll-driven 3D landing page',
    sections: [
      {
        id: 'hero',
        title: 'Welcome',
        subtitle: 'Scroll to explore',
        content: 'Discover our product in 3D',
        scrollTrigger: 0,
        camera: {
          position: { x: 0, y: 0, z: 10 },
          target: { x: 0, y: 0, z: 0 },
          fov: 60,
        },
        animation: { type: 'fade', duration: 1000 },
      },
      {
        id: 'features',
        title: 'Features',
        subtitle: 'What makes us different',
        content: 'Explore key features',
        scrollTrigger: 0.25,
        camera: {
          position: { x: 5, y: 2, z: 5 },
          target: { x: 2, y: 1, z: 0 },
        },
        animation: { type: 'slide', duration: 800 },
      },
      {
        id: 'demo',
        title: 'Live Demo',
        subtitle: 'Try it yourself',
        content: 'Interactive 3D demo',
        scrollTrigger: 0.5,
        camera: {
          position: { x: -5, y: 1, z: 8 },
          target: { x: -2, y: 0, z: 0 },
        },
        animation: { type: 'scale', duration: 1200 },
      },
      {
        id: 'cta',
        title: 'Get Started',
        subtitle: 'Ready to begin?',
        content: 'Sign up today',
        scrollTrigger: 0.75,
        camera: {
          position: { x: 0, y: 3, z: 12 },
          target: { x: 0, y: 1, z: 0 },
        },
        animation: { type: 'fade', duration: 1000 },
      },
    ],
    hero: {
      headline: 'Experience the Future',
      subtitle: 'Interactive 3D web experiences',
      ctaText: 'Explore Now',
      ctaUrl: '#features',
    },
    seo: {
      metaTitle: 'Immersive 3D Landing Page',
      metaDescription: 'Scroll-driven 3D experience with performance and accessibility',
      ogImage: '/og-image.jpg',
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Immersive 3D Experience',
      },
    },
    performance: {
      budget: { js: 500, css: 50, total: 2000 },
      lazyLoad: true,
      compression: 'brotli',
    },
    accessibility: {
      reducedMotion: true,
      keyboardNav: true,
      textAlternative: 'Interactive 3D landing page with scroll-driven camera animation',
    },
  };
}

// Validate landing page completeness
export function validateLandingPage(page: LandingPage): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!page.title) issues.push('Missing title');
  if (!page.description) issues.push('Missing description');
  if (page.sections.length < 3) issues.push('Need at least 3 sections');
  if (!page.hero.headline) issues.push('Missing hero headline');
  if (!page.seo.metaTitle) issues.push('Missing SEO title');
  if (!page.accessibility.textAlternative) issues.push('Missing text alternative');
  return { valid: issues.length === 0, issues };
}

// Check performance budget
export function checkPerformanceBudget(page: LandingPage, actual: { js: number; css: number; total: number }): { passed: boolean; failures: string[] } {
  const failures: string[] = [];
  if (actual.js > page.performance.budget.js) failures.push(`JS: ${actual.js}KB > ${page.performance.budget.js}KB`);
  if (actual.css > page.performance.budget.css) failures.push(`CSS: ${actual.css}KB > ${page.performance.budget.css}KB`);
  if (actual.total > page.performance.budget.total) failures.push(`Total: ${actual.total}KB > ${page.performance.budget.total}KB`);
  return { passed: failures.length === 0, failures };
}

// Accessibility audit
export function auditAccessibility(page: LandingPage): { score: number; issues: string[] } {
  const issues: string[] = [];
  let score = 100;
  if (!page.accessibility.reducedMotion) { issues.push('No reduced motion support'); score -= 20; }
  if (!page.accessibility.keyboardNav) { issues.push('No keyboard navigation'); score -= 20; }
  if (!page.accessibility.textAlternative) { issues.push('No text alternative'); score -= 30; }
  if (page.sections.length > 10) { issues.push('Too many sections — complex for screen readers'); score -= 10; }
  return { score: Math.max(0, score), issues };
}
