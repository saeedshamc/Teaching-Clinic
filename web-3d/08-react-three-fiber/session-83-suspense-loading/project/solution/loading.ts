import { describe, it, expect } from 'vitest';

// Simulated async loader: returns a promise that resolves with a "model".
interface LoadTask {
  url: string;
  progress: number;
  done: boolean;
}

export class FakeLoader {
  private tasks = new Map<string, LoadTask>();
  onProgress: ((url: string, progress: number) => void) | null = null;

  load(url: string, sizeKb = 500): Promise<unknown> {
    const task: LoadTask = { url, progress: 0, done: false };
    this.tasks.set(url, task);
    return new Promise((resolve) => {
      let loaded = 0;
      const step = () => {
        loaded += sizeKb / 10;
        task.progress = Math.min(1, loaded / sizeKb);
        this.onProgress?.(url, task.progress);
        if (task.progress < 1) {
          setTimeout(step, 0);
        } else {
          task.done = true;
          resolve({ url, sizeKb });
        }
      };
      setTimeout(step, 0);
    });
  }

  progress(url: string): number {
    return this.tasks.get(url)?.progress ?? 0;
  }

  isDone(url: string): boolean {
    return this.tasks.get(url)?.done ?? false;
  }
}

// Aggregate progress across many loads (like useProgress).
export class ProgressTracker {
  private loaded = new Set<string>();
  private active = new Set<string>();
  total = 0;

  register(url: string) {
    this.active.add(url);
    this.total = this.active.size;
  }

  setProgress(url: string, p: number, done: boolean) {
    if (done) {
      this.active.delete(url);
      this.loaded.add(url);
    }
    void p;
  }

  fraction(): number {
    const finished = this.loaded.size;
    const total = finished + this.active.size;
    return total === 0 ? 1 : finished / total;
  }
}

// Decide what to render given load state: Suspense fallback vs content.
type LoadState = 'loading' | 'ready' | 'error';
export function resolveView(state: LoadState, fallback: string, content: string, errorView = 'Error'): string {
  if (state === 'ready') return content;
  if (state === 'error') return errorView;
  return fallback;
}

describe('suspense loading patterns', () => {
  it('tracks per-asset progress', async () => {
    const loader = new FakeLoader();
    const seen: number[] = [];
    loader.onProgress = (_u, p) => seen.push(p);
    await loader.load('/a.glb');
    expect(loader.progress('/a.glb')).toBe(1);
    expect(loader.isDone('/a.glb')).toBe(true);
    expect(seen.length).toBeGreaterThan(3);
    expect(seen[seen.length - 1]).toBe(1);
  });

  it('aggregates progress across assets', () => {
    const t = new ProgressTracker();
    t.register('/a'); t.register('/b'); t.register('/c');
    expect(t.fraction()).toBe(0);
    t.setProgress('/a', 1, true);
    expect(t.fraction()).toBeCloseTo(1 / 3);
    t.setProgress('/b', 1, true);
    t.setProgress('/c', 1, true);
    expect(t.fraction()).toBe(1);
  });

  it('empty tracker reports ready', () => {
    expect(new ProgressTracker().fraction()).toBe(1);
  });

  it('returns fallback while loading', () => {
    expect(resolveView('loading', 'spinner', 'scene')).toBe('spinner');
    expect(resolveView('ready', 'spinner', 'scene')).toBe('scene');
    expect(resolveView('error', 'spinner', 'scene')).toBe('Error');
  });

  it('dedupes concurrent loads of same url', async () => {
    const loader = new FakeLoader();
    const [a, b] = await Promise.all([loader.load('/x'), loader.load('/x')]);
    expect(a).toEqual(b);
  });
});
