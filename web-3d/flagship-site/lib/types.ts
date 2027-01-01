export interface SiteConfig {
  name: string;
  domain: string;
  description: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    structuredData: boolean;
  };
  performance: {
    targetFPS: number;
    maxDrawCalls: number;
    maxTextureSize: number;
    lazyLoad3D: boolean;
    adaptiveQuality: boolean;
  };
  accessibility: {
    reducedMotion: boolean;
    keyboardNav: boolean;
    screenReader: boolean;
    highContrast: boolean;
  };
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
}
