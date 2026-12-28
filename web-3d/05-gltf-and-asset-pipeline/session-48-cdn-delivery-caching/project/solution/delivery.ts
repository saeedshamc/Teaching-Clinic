/** CDN delivery and caching strategies for 3D assets. */

/** Cache control headers for different asset types. */
export const CACHE_HEADERS = {
  "immutable": {
    "Cache-Control": "public, max-age=31536000, immutable",
    useFor: "Hashed filenames (content-hash)",
    example: "model.a1b2c3d4.glb",
  },
  "long": {
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    useFor: "Versioned assets",
    example: "model.v2.glb",
  },
  "short": {
    "Cache-Control": "public, max-age=3600",
    useFor: "Frequently updated assets",
    example: "config.json",
  },
  "no-cache": {
    "Cache-Control": "no-cache, must-revalidate",
    useFor: "HTML, manifests",
    example: "index.html",
  },
} as const;

/** CDN providers comparison. */
export const CDN_PROVIDERS = {
  "cloudflare": {
    name: "Cloudflare",
    free: true,
    edgeLocations: 300,
    features: ["DDoS protection", "Image optimization", "Workers"],
    bestFor: "General purpose, free tier",
  },
  "aws-cloudfront": {
    name: "AWS CloudFront",
    free: false,
    edgeLocations: 400,
    features: ["Lambda@Edge", "Origin Shield", "Real-time logs"],
    bestFor: "AWS ecosystem, enterprise",
  },
  "fastly": {
    name: "Fastly",
    free: false,
    edgeLocations: 200,
    features: ["Real-time purging", "Compute@Edge", "Image optimization"],
    bestFor: "Real-time updates, media",
  },
  "jsdelivr": {
    name: "jsDelivr",
    free: true,
    edgeLocations: "global",
    features: ["GitHub/npm integration", "Automatic minification"],
    bestFor: "npm packages, GitHub files",
  },
  "github-pages": {
    name: "GitHub Pages",
    free: true,
    edgeLocations: "limited",
    features: ["Free hosting", "Custom domain"],
    bestFor: "Static sites, demos",
  },
  "vercel": {
    name: "Vercel",
    free: true,
    edgeLocations: "global",
    features: ["Edge functions", "Automatic HTTPS", "Preview deployments"],
    bestFor: "Next.js, modern frameworks",
  },
  "netlify": {
    name: "Netlify",
    free: true,
    edgeLocations: "global",
    features: ["Forms", "Functions", "Split testing"],
    bestFor: "Static sites, JAMstack",
  },
} as const;

/** Asset delivery strategies. */
export interface DeliveryStrategy {
  name: string;
  description: string;
  preload: boolean;
  priority: "high" | "low" | "auto";
}

export const DELIVERY_STRATEGIES: DeliveryStrategy[] = [
  {
    name: "hero-model",
    description: "Main model — load immediately",
    preload: true,
    priority: "high",
  },
  {
    name: "environment",
    description: "HDRI/environment map — load early",
    preload: true,
    priority: "high",
  },
  {
    name: "textures",
    description: "Model textures — load with model",
    preload: false,
    priority: "auto",
  },
  {
    name: "animations",
    description: "Animation clips — lazy load",
    preload: false,
    priority: "low",
  },
  {
    name: "props",
    description: "Secondary objects — lazy load on demand",
    preload: false,
    priority: "low",
  },
  {
    name: "audio",
    description: "Audio files — lazy load on interaction",
    preload: false,
    priority: "low",
  },
];

/** Preload link generation. */
export function generatePreloadLinks(assets: { url: string; as: string; type?: string }[]): string {
  return assets.map(asset => {
    const typeAttr = asset.type ? ` type="${asset.type}"` : "";
    return `<link rel="preload" href="${asset.url}" as="${asset.as}"${typeAttr}>`;
  }).join("\n");
}

/** Cache key strategy. */
export function cacheKey(url: string, version?: string): string {
  if (version) return `${url}?v=${version}`;
  // Extract hash from filename if present
  const match = url.match(/\.([a-f0-9]{8,})\./);
  if (match) return url;
  return url;
}

/** CDN URL transformation. */
export function cdnUrl(origin: string, path: string, provider: keyof typeof CDN_PROVIDERS): string {
  const cdnDomains: Record<string, string> = {
    "cloudflare": "cdn.example.com",
    "aws-cloudfront": "d1234.cloudfront.net",
    "fastly": "cdn.example.com",
    "jsdelivr": "cdn.jsdelivr.net",
    "github-pages": "user.github.io/repo",
    "vercel": "cdn.vercel.app",
    "netlify": "cdn.netlify.app",
  };
  return `https://${cdnDomains[provider]}/${path}`;
}

/** Compression recommendations. */
export const COMPRESSION_RECOMMENDATIONS = {
  "models": {
    formats: ["glb", "gltf"],
    compression: "gzip/brotli",
    minSize: "already compressed — focus on Draco/Meshopt",
  },
  "textures": {
    formats: ["ktx2", "webp"],
    compression: "already compressed — focus on KTX2",
    minSize: "KTX2 is GPU-compressed — don't re-compress",
  },
  "audio": {
    formats: ["mp3", "ogg", "m4a"],
    compression: "already compressed — use appropriate bitrate",
    minSize: "128kbps MP3 for ambient, 256kbps for music",
  },
  "html": {
    formats: ["html"],
    compression: "gzip/brotli — always",
    minSize: "brotli preferred, gzip fallback",
  },
} as const;

/** Service worker caching strategy. */
export function serviceWorkerStrategy(): {
  cacheName: string;
  urlsToCache: string[];
  runtimeCaching: { urlPattern: RegExp; handler: string }[];
} {
  return {
    cacheName: "web3d-assets-v1",
    urlsToCache: ["/", "/index.html", "/manifest.json"],
    runtimeCaching: [
      { urlPattern: /\.(glb|gltf|bin)$/, handler: "CacheFirst" },
      { urlPattern: /\.(ktx2|png|jpg|webp)$/, handler: "CacheFirst" },
      { urlPattern: /\.(js|css)$/, handler: "StaleWhileRevalidate" },
      { urlPattern: /\.(mp3|ogg|wav)$/, handler: "CacheFirst" },
    ],
  };
}
