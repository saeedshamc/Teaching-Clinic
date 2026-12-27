/**
 * Modern JS patterns for 3D work: dynamic imports, loading states,
 * retry logic, and dependency preloading.
 */

export interface LoadResult<T> {
  ok: boolean;
  data?: T;
  error?: Error;
  attempts: number;
}

/** Dynamic import with retry and exponential backoff. */
export async function importWithRetry<T>(
  loader: () => Promise<T>,
  options: { retries?: number; baseDelay?: number; onRetry?: (attempt: number) => void } = {}
): Promise<LoadResult<T>> {
  const { retries = 2, baseDelay = 500, onRetry } = options;
  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const data = await loader();
      return { ok: true, data, attempts: attempt + 1 };
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      if (attempt < retries) {
        onRetry?.(attempt + 1);
        await delay(baseDelay * Math.pow(2, attempt));
      }
    }
  }
  return { ok: false, error: lastError, attempts: retries + 1 };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Loading state machine for asset groups. */
export class AssetLoader<T extends Record<string, unknown>> {
  private loaded = new Map<keyof T, unknown>();
  private failed = new Map<keyof T, Error>();
  private total: number;

  constructor(private readonly loaders: Partial<Record<keyof T, () => Promise<unknown>>>) {
    this.total = Object.keys(loaders).length;
  }

  get progress(): { loaded: number; failed: number; total: number; percent: number } {
    return {
      loaded: this.loaded.size,
      failed: this.failed.size,
      total: this.total,
      percent: this.total === 0 ? 100 : Math.round(((this.loaded.size + this.failed.size) / this.total) * 100),
    };
  }

  get isComplete(): boolean {
    return this.loaded.size + this.failed.size >= this.total;
  }

  async loadAll(): Promise<{ data: Partial<T>; errors: Map<keyof T, Error> }> {
    const entries = Object.entries(this.loaders) as [keyof T, () => Promise<unknown>][];
    await Promise.allSettled(
      entries.map(async ([key, loader]) => {
        try {
          this.loaded.set(key, await loader());
        } catch (err) {
          this.failed.set(key, err instanceof Error ? err : new Error(String(err)));
        }
      })
    );
    const data: Partial<T> = {};
    for (const [k, v] of this.loaded) data[k] = v as T[keyof T];
    return { data, errors: this.failed };
  }
}

/** Preload critical assets in parallel, non-blocking. */
export function preloadAssets(urls: string[]): void {
  for (const url of urls) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = url.endsWith(".glb") || url.endsWith(".gltf") ? "fetch" : "image";
    link.href = url;
    document.head.appendChild(link);
  }
}

/** Sequential loader for ordered dependencies (e.g., HDR before env). */
export async function loadSequential<T>(
  steps: Array<{ name: string; load: () => Promise<T> }>
): Promise<{ results: T[]; errors: Array<{ name: string; error: Error }> }> {
  const results: T[] = [];
  const errors: Array<{ name: string; error: Error }> = [];

  for (const step of steps) {
    try {
      results.push(await step.load());
    } catch (err) {
      errors.push({ name: step.name, error: err instanceof Error ? err : new Error(String(err)) });
      // Stop on first error for sequential deps
      break;
    }
  }
  return { results, errors };
}

/** Type-safe event emitter for loading progress. */
export class ProgressEmitter {
  private listeners = new Set<(loaded: number, total: number) => void>();

  onProgress(cb: (loaded: number, total: number) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  emit(loaded: number, total: number): void {
    for (const cb of this.listeners) cb(loaded, total);
  }
}
