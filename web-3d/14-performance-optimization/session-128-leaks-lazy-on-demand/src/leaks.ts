// Memory leak detection and lazy loading / on-demand rendering.
// Patterns for detecting leaks and deferring 3D work.

// --- Memory leak detection ---

export interface ResourceTracker {
  geometries: Set<string>;
  materials: Set<string>;
  textures: Set<string>;
}

export class LeakDetector {
  private allocated = new Map<string, number>();
  private freed = new Map<string, number>();

  alloc(type: 'geometry' | 'material' | 'texture', id: string) {
    this.allocated.set(type, (this.allocated.get(type) || 0) + 1);
    this.freed.set(type, this.freed.get(type) || 0);
  }

  free(type: 'geometry' | 'material' | 'texture', id: string) {
    this.freed.set(type, (this.freed.get(type) || 0) + 1);
  }

  leaks(): { type: string; count: number }[] {
    const result: { type: string; count: number }[] = [];
    for (const [type, allocCount] of this.allocated) {
      const freeCount = this.freed.get(type) || 0;
      if (allocCount > freeCount) {
        result.push({ type, count: allocCount - freeCount });
      }
    }
    return result;
  }

  hasLeaks(): boolean {
    return this.leaks().length > 0;
  }
}

// --- Lazy loading ---

export class LazyLoader<T> {
  private cache = new Map<string, T>();
  private loading = new Map<string, Promise<T>>();
  private loader: (key: string) => Promise<T>;

  constructor(loader: (key: string) => Promise<T>) {
    this.loader = loader;
  }

  async get(key: string): Promise<T> {
    if (this.cache.has(key)) return this.cache.get(key)!;
    if (this.loading.has(key)) return this.loading.get(key)!;

    const promise = this.loader(key).then(result => {
      this.cache.set(key, result);
      this.loading.delete(key);
      return result;
    }).catch(err => {
      this.loading.delete(key);
      throw err;
    });

    this.loading.set(key, promise);
    return promise;
  }

  has(key: string): boolean { return this.cache.has(key); }
  size(): number { return this.cache.size; }
  clear() { this.cache.clear(); this.loading.clear(); }
}

// --- On-demand rendering ---

export class OnDemandRenderer {
  private needsRender = true;
  private renderCallback: (() => void) | null = null;
  private rafId: number | null = null;

  constructor(callback: () => void) {
    this.renderCallback = callback;
  }

  invalidate() {
    this.needsRender = true;
    this.scheduleRender();
  }

  private scheduleRender() {
    if (this.rafId !== null) return; // already scheduled
    const raf = typeof requestAnimationFrame !== 'undefined'
      ? requestAnimationFrame
      : (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 16) as unknown as number;
    this.rafId = raf(() => {
      this.rafId = null;
      if (this.needsRender) {
        this.needsRender = false;
        this.renderCallback?.();
      }
    });
  }

  // Manual render for when animation is not needed
  render() {
    this.needsRender = true;
    this.scheduleRender();
  }

  dispose() {
    if (this.rafId !== null) {
      if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(this.rafId);
      else clearTimeout(this.rafId);
    }
  }
}

// --- Intersection-based lazy load ---

export interface ViewportEntry {
  id: string;
  isIntersecting: boolean;
  intersectionRatio: number;
}

export class LazySceneLoader {
  private loaded = new Set<string>();
  private loading = new Set<string>();

  constructor(private loader: (id: string) => Promise<void>) {}

  async checkVisibility(entries: ViewportEntry[]): Promise<void> {
    for (const entry of entries) {
      if (entry.isIntersecting && !this.loaded.has(entry.id) && !this.loading.has(entry.id)) {
        this.loading.add(entry.id);
        try {
          await this.loader(entry.id);
          this.loaded.add(entry.id);
        } finally {
          this.loading.delete(entry.id);
        }
      }
    }
  }

  isLoaded(id: string): boolean { return this.loaded.has(id); }
  isLoading(id: string): boolean { return this.loading.has(id); }
}
