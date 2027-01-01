// CDN, Caching & Compression — headers, strategies, asset delivery.

export interface CacheHeaders {
  'Cache-Control': string;
  'ETag'?: string;
  'Last-Modified'?: string;
  'Expires'?: string;
}

export interface AssetType {
  extension: string;
  mimeType: string;
  cacheStrategy: 'immutable' | 'short' | 'no-cache' | 'revalidate';
  compression: 'gzip' | 'brotli' | 'none';
  cdnOptimized: boolean;
}

// Asset type definitions
export const ASSET_TYPES: Record<string, AssetType> = {
  '.js': { extension: '.js', mimeType: 'application/javascript', cacheStrategy: 'revalidate', compression: 'brotli', cdnOptimized: true },
  '.css': { extension: '.css', mimeType: 'text/css', cacheStrategy: 'revalidate', compression: 'brotli', cdnOptimized: true },
  '.html': { extension: '.html', mimeType: 'text/html', cacheStrategy: 'no-cache', compression: 'gzip', cdnOptimized: false },
  '.glb': { extension: '.glb', mimeType: 'model/gltf-binary', cacheStrategy: 'immutable', compression: 'none', cdnOptimized: true },
  '.gltf': { extension: '.gltf', mimeType: 'model/gltf+json', cacheStrategy: 'revalidate', compression: 'brotli', cdnOptimized: true },
  '.ktx2': { extension: '.ktx2', mimeType: 'image/ktx2', cacheStrategy: 'immutable', compression: 'none', cdnOptimized: true },
  '.png': { extension: '.png', mimeType: 'image/png', cacheStrategy: 'immutable', compression: 'none', cdnOptimized: true },
  '.jpg': { extension: '.jpg', mimeType: 'image/jpeg', cacheStrategy: 'immutable', compression: 'none', cdnOptimized: true },
  '.webp': { extension: '.webp', mimeType: 'image/webp', cacheStrategy: 'immutable', compression: 'none', cdnOptimized: true },
  '.woff2': { extension: '.woff2', mimeType: 'font/woff2', cacheStrategy: 'immutable', compression: 'none', cdnOptimized: true },
};

// Get cache headers for asset
export function getCacheHeaders(filePath: string, isHashed = false): CacheHeaders {
  const ext = filePath.substring(filePath.lastIndexOf('.'));
  const assetType = ASSET_TYPES[ext] || ASSET_TYPES['.bin'];

  let cacheControl: string;
  switch (assetType.cacheStrategy) {
    case 'immutable':
      cacheControl = 'public, max-age=31536000, immutable'; // 1 year
      break;
    case 'short':
      cacheControl = 'public, max-age=3600'; // 1 hour
      break;
    case 'no-cache':
      cacheControl = 'no-cache, must-revalidate';
      break;
    case 'revalidate':
      cacheControl = 'public, max-age=0, must-revalidate';
      break;
  }

  // Hashed files can be immutable
  if (isHashed) {
    cacheControl = 'public, max-age=31536000, immutable';
  }

  return {
    'Cache-Control': cacheControl,
    'ETag': `"${filePath}-${Date.now()}"`,
  };
}

// Nginx config for 3D assets
export const NGINX_CONFIG = `
# 3D assets — long cache, immutable
location ~* \\.(glb|gltf|ktx2|bin)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
  add_header Access-Control-Allow-Origin "*";
  types { model/gltf-binary glb; }
}

# Hashed assets — immutable
location ~* \\.(js|css|woff2|png|jpg|webp)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}

# HTML — always revalidate
location ~* \\.html$ {
  expires -1;
  add_header Cache-Control "no-cache, must-revalidate";
}

# Compression
gzip on;
gzip_types application/javascript text/css application/json model/gltf+json;
gzip_min_length 1000;

brotli on;
brotli_types application/javascript text/css application/json;
brotli_comp_level 6;
`;

// CDN URL generator
export function cdnUrl(assetPath: string, cdnBase: string, version?: string): string {
  const cleanPath = assetPath.replace(/^\/+/, '');
  const versioned = version ? `?v=${version}` : '';
  return `${cdnBase.replace(/\/+$/, '')}/${cleanPath}${versioned}`;
}

// Check if asset should use CDN
export function shouldUseCDN(assetType: AssetType, fileSize: number): boolean {
  // Small files may not benefit from CDN overhead
  return assetType.cdnOptimized && fileSize > 10 * 1024; // > 10KB
}

// Compression ratio estimator
export function estimateCompression(originalSize: number, algorithm: 'gzip' | 'brotli'): number {
  const ratios = { gzip: 0.3, brotli: 0.22 };
  return Math.ceil(originalSize * ratios[algorithm]);
}

// Cache strategy recommendation
export function recommendCacheStrategy(filePath: string, isHashed: boolean): string {
  if (isHashed) return 'immutable';
  const ext = filePath.substring(filePath.lastIndexOf('.'));
  return ASSET_TYPES[ext]?.cacheStrategy || 'revalidate';
}
