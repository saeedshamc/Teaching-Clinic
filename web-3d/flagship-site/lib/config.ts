import type { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  name: 'Aurora Studio',
  domain: 'aurora.studio',
  description: 'Award-winning 3D web experiences and interactive installations',
  seo: {
    title: 'Aurora Studio — Immersive 3D Web Experiences',
    description:
      'Aurora Studio crafts award-level interactive 3D websites, product configurators and WebXR experiences with Next.js, React Three Fiber and WebGL.',
    keywords: ['3d web', 'webgl', 'react three fiber', 'webxr', 'interactive experiences'],
    ogImage: '/og.png',
    structuredData: true,
  },
  performance: {
    targetFPS: 60,
    maxDrawCalls: 50,
    maxTextureSize: 2048,
    lazyLoad3D: true,
    adaptiveQuality: true,
  },
  accessibility: {
    reducedMotion: true,
    keyboardNav: true,
    screenReader: true,
    highContrast: true,
  },
};

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: `https://${siteConfig.domain}`,
  description: siteConfig.seo.description,
};

export const projects = [
  {
    slug: 'nebula-landing',
    title: 'Nebula Landing',
    description: 'Scroll-driven immersive landing page with shader-driven visuals.',
    tags: ['Next.js', 'R3F', 'GLSL'],
  },
  {
    slug: 'orbit-configurator',
    title: 'Orbit Configurator',
    description: 'Real-time product configurator with glTF variants and AR preview.',
    tags: ['R3F', 'glTF', 'WebXR'],
  },
  {
    slug: 'pulse-dashboard',
    title: 'Pulse Dashboard',
    description: '3D data visualization dashboard with live-updating charts.',
    tags: ['D3-style', 'WebGL', 'SSE'],
  },
];

export const posts = [
  {
    slug: 'shipping-3d-on-the-web',
    title: 'Shipping 3D on the Web Without Killing Performance',
    excerpt: 'Budgets, lazy loading and adaptive quality — what actually moves Core Web Vitals.',
    date: '2025-11-02',
  },
  {
    slug: 'r3f-production-patterns',
    title: 'React Three Fiber Patterns for Production',
    excerpt: 'Refs over state, instancing, and the render-loop mistakes that cost frames.',
    date: '2025-10-18',
  },
  {
    slug: 'webxr-beyond-the-demo',
    title: 'WebXR Beyond the Demo',
    excerpt: 'Session management, comfort and fallbacks for real immersive experiences.',
    date: '2025-09-30',
  },
];
