// Lazy module loader — defers expensive requires until first use.
const cache = new Map();

export function lazyRequire(path, factory) {
  return function (...args) {
    if (!cache.has(path)) {
      const start = performance.now();
      const mod = factory();
      cache.set(path, { mod, loadTime: performance.now() - start });
    }
    return cache.get(path).mod(...args);
  };
}

export function getLoadStats() {
  return [...cache.entries()].map(([path, { loadTime }]) => ({
    path, loadTime: Math.round(loadTime * 100) / 100,
  }));
}

export function clearCache() {
  cache.clear();
}
