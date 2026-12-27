import { describe, it, expect, vi } from "vitest";
import { importWithRetry, AssetLoader, loadSequential, ProgressEmitter } from "./module-loader";

describe("importWithRetry", () => {
  it("returns data on first success", async () => {
    const loader = vi.fn().mockResolvedValue({ cube: true });
    const result = await importWithRetry(loader);
    expect(result.ok).toBe(true);
    expect(result.data).toEqual({ cube: true });
    expect(result.attempts).toBe(1);
  });

  it("retries on failure", async () => {
    const loader = vi.fn()
      .mockRejectedValueOnce(new Error("net"))
      .mockResolvedValue("ok");
    const result = await importWithRetry(loader, { retries: 2, baseDelay: 10 });
    expect(result.ok).toBe(true);
    expect(result.attempts).toBe(2);
  });

  it("returns error after exhausting retries", async () => {
    const loader = vi.fn().mockRejectedValue(new Error("fail"));
    const result = await importWithRetry(loader, { retries: 1, baseDelay: 10 });
    expect(result.ok).toBe(false);
    expect(result.error?.message).toBe("fail");
    expect(result.attempts).toBe(2);
  });
});

describe("AssetLoader", () => {
  it("loads all assets and tracks progress", async () => {
    const loader = new AssetLoader<{ a: string; b: string }>({
      a: () => Promise.resolve("A"),
      b: () => Promise.resolve("B"),
    });
    const { data, errors } = await loader.loadAll();
    expect(errors.size).toBe(0);
    expect(data.a).toBe("A");
    expect(data.b).toBe("B");
    expect(loader.isComplete).toBe(true);
    expect(loader.progress.percent).toBe(100);
  });

  it("tracks failures separately", async () => {
    const loader = new AssetLoader<{ a: string; b: string }>({
      a: () => Promise.resolve("A"),
      b: () => Promise.reject(new Error("404")),
    });
    const { data, errors } = await loader.loadAll();
    expect(data.a).toBe("A");
    expect(data.b).toBeUndefined();
    expect(errors.get("b")?.message).toBe("404");
    expect(loader.progress.failed).toBe(1);
  });
});

describe("loadSequential", () => {
  it("loads in order", async () => {
    const order: string[] = [];
    const { results } = await loadSequential([
      { name: "a", load: async () => { order.push("a"); return 1; } },
      { name: "b", load: async () => { order.push("b"); return 2; } },
    ]);
    expect(order).toEqual(["a", "b"]);
    expect(results).toEqual([1, 2]);
  });

  it("stops on first error", async () => {
    const { results, errors } = await loadSequential([
      { name: "a", load: async () => 1 },
      { name: "b", load: async () => { throw new Error("bad"); } },
      { name: "c", load: async () => 3 },
    ]);
    expect(results).toEqual([1]);
    expect(errors[0].name).toBe("b");
  });
});

describe("ProgressEmitter", () => {
  it("emits progress to listeners", () => {
    const emitter = new ProgressEmitter();
    const cb = vi.fn();
    const unsub = emitter.onProgress(cb);
    emitter.emit(3, 10);
    expect(cb).toHaveBeenCalledWith(3, 10);
    unsub();
    emitter.emit(4, 10);
    expect(cb).toHaveBeenCalledTimes(1);
  });
});
