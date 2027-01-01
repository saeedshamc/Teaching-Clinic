// Applied Domains Review — checklist for choosing the right 3D approach.

export type DomainType =
  | 'product-configurator'
  | 'portfolio'
  | 'data-viz'
  | 'real-estate'
  | 'webxr'
  | 'game'
  | 'map-terrain'
  | 'generative-art'
  | 'ecommerce'
  | 'education';

export interface DomainRequirements {
  needsInteractivity: boolean;
  needsRealTime: boolean;
  needsXR: boolean;
  needsPhysics: boolean;
  needsAudio: boolean;
  targetAudience: 'consumer' | 'enterprise' | 'education' | 'developer';
  performanceCritical: boolean;
}

export interface DomainRecommendation {
  domain: DomainType;
  complexity: 'low' | 'medium' | 'high';
  frameworks: string[];
  keyChallenges: string[];
  performanceTips: string[];
}

export const DOMAIN_MATRIX: Record<DomainType, DomainRecommendation> = {
  'product-configurator': {
    domain: 'product-configurator',
    complexity: 'medium',
    frameworks: ['Three.js', 'R3F', 'drei'],
    keyChallenges: ['variant switching', 'material updates', 'price sync'],
    performanceTips: ['preload variants', 'LOD for detail', 'instancing for parts'],
  },
  'portfolio': {
    domain: 'portfolio',
    complexity: 'medium',
    frameworks: ['Three.js', 'R3F', 'GSAP'],
    keyChallenges: ['scroll performance', 'LCP optimization', 'mobile fallback'],
    performanceTips: ['lazy load sections', 'compressed textures', 'static fallback'],
  },
  'data-viz': {
    domain: 'data-viz',
    complexity: 'high',
    frameworks: ['Three.js', 'D3', 'deck.gl'],
    keyChallenges: ['large datasets', 'real-time updates', 'color scales'],
    performanceTips: ['instancing', 'LOD', 'Web Workers for data'],
  },
  'real-estate': {
    domain: 'real-estate',
    complexity: 'medium',
    frameworks: ['Three.js', 'R3F', 'WebXR'],
    keyChallenges: ['floor plan accuracy', 'walkthrough UX', 'VR support'],
    performanceTips: ['LOD for buildings', 'texture atlases', 'progressive loading'],
  },
  'webxr': {
    domain: 'webxr',
    complexity: 'high',
    frameworks: ['Three.js', 'WebXR API'],
    keyChallenges: ['controller input', 'hit testing', 'performance (90fps)'],
    performanceTips: ['instancing', 'simple shaders', 'foveated rendering'],
  },
  'game': {
    domain: 'game',
    complexity: 'high',
    frameworks: ['Three.js', 'cannon-es', 'Rapier'],
    keyChallenges: ['game loop', 'collision', 'input', 'state management'],
    performanceTips: ['object pooling', 'spatial partitioning', 'LOD'],
  },
  'map-terrain': {
    domain: 'map-terrain',
    complexity: 'high',
    frameworks: ['Three.js', 'Cesium', 'Mapbox'],
    keyChallenges: ['large terrain', 'LOD', 'streaming'],
    performanceTips: ['chunked loading', 'LOD', 'instancing'],
  },
  'generative-art': {
    domain: 'generative-art',
    complexity: 'medium',
    frameworks: ['Three.js', 'ShaderMaterial', 'Web Audio'],
    keyChallenges: ['particle systems', 'audio sync', 'seeded randomness'],
    performanceTips: ['GPU particles', 'instancing', 'LOD'],
  },
  'ecommerce': {
    domain: 'ecommerce',
    complexity: 'medium',
    frameworks: ['Three.js', 'R3F', 'Next.js'],
    keyChallenges: ['cart sync', 'variant loading', 'AR try-on'],
    performanceTips: ['image fallbacks', 'lazy 3D', 'CDN'],
  },
  'education': {
    domain: 'education',
    complexity: 'medium',
    frameworks: ['Three.js', 'R3F', 'React'],
    keyChallenges: ['content structure', 'interactivity', 'accessibility'],
    performanceTips: ['simple models', 'text alternatives', 'progressive loading'],
  },
};

// Recommend domain based on requirements
export function recommendDomain(req: DomainRequirements): DomainType[] {
  const scores: Record<DomainType, number> = {} as any;
  for (const domain of Object.keys(DOMAIN_MATRIX) as DomainType[]) {
    let score = 0;
    const rec = DOMAIN_MATRIX[domain];
    if (req.needsXR && domain === 'webxr') score += 10;
    if (req.needsPhysics && domain === 'game') score += 5;
    if (req.needsAudio && domain === 'generative-art') score += 5;
    if (req.performanceCritical && rec.complexity === 'low') score += 3;
    if (req.targetAudience === 'education' && domain === 'education') score += 8;
    if (req.targetAudience === 'consumer' && domain === 'ecommerce') score += 5;
    scores[domain] = score;
  }
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([domain]) => domain as DomainType);
}

// Check if requirements are feasible
export function feasibilityCheck(req: DomainRequirements): { feasible: boolean; warnings: string[] } {
  const warnings: string[] = [];
  if (req.needsXR && !req.needsInteractivity) warnings.push('XR without interactivity may not justify XR complexity');
  if (req.performanceCritical && req.needsRealTime && req.needsPhysics) warnings.push('Real-time physics + performance critical = challenging');
  if (req.targetAudience === 'education' && req.needsXR) warnings.push('XR in education requires hardware — consider fallback');
  return { feasible: warnings.length === 0, warnings };
}

// Performance checklist for any 3D project
export const PERFORMANCE_CHECKLIST = [
  'Compress textures (KTX2/Basis)',
  'Use Draco/Meshopt for geometry',
  'Implement LOD for complex models',
  'Instance repeated objects',
  'Lazy load 3D content',
  'On-demand rendering for static scenes',
  'Adaptive quality for mobile',
  'Monitor with renderer.info',
  'Set performance budget',
  'Test on low-end devices',
];

// Accessibility checklist
export const A11Y_CHECKLIST = [
  'Semantic HTML alongside canvas',
  'Text alternatives for 3D content',
  'Keyboard navigation support',
  'Reduced motion support',
  'ARIA labels for canvas',
  'Contrast for UI overlays',
  'Focus management',
  'Screen reader announcements',
];
