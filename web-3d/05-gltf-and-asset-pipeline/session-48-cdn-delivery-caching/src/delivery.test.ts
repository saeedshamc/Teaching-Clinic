import { describe, it, expect } from "vitest";
import {
  CACHE_HEADERS, CDN_PROVIDERS, generatePreloadLinks,
  cacheKey, cdnUrl, serviceWorkerStrategy,
} from "./delivery";

describe("cache headers", () => {
  it("has immutable for hashed files", () => {
    expect(CACHE_HEADERS.immutable["Cache-Control"]).toContain("immutable");
  });

  it("has no-cache for HTML", () => {
    expect(CACHE_HEADERS["no-cache"]["Cache-Control"]).toContain("no-cache");
  });
});

describe("CDN providers", () => {
  it("has multiple providers", () => {
    expect(Object.keys(CDN_PROVIDERS).length).toBeGreaterThan(5);
  });

  it("cloudflare has free tier", () => {
    expect(CDN_PROVIDERS.cloudflare.free).toBe(true);
  });
});

describe("generatePreloadLinks", () => {
  it("generates preload links", () => {
    const links = generatePreloadLinks([
      { url: "/model.glb", as: "fetch" },
      { url: "/texture.ktx2", as: "image" },
    ]);
    expect(links).toContain('rel="preload"');
    expect(links).toContain("model.glb");
    expect(links).toContain("texture.ktx2");
  });
});

describe("cacheKey", () => {
  it("returns URL with version", () => {
    expect(cacheKey("/model.glb", "2")).toBe("/model.glb?v=2");
  });

  it("detects hash in filename", () => {
    expect(cacheKey("/model.a1b2c3d4.glb")).toBe("/model.a1b2c3d4.glb");
  });
});

describe("cdnUrl", () => {
  it("generates CDN URL", () => {
    const url = cdnUrl("origin.com", "models/hero.glb", "cloudflare");
    expect(url).toContain("cdn.example.com");
    expect(url).toContain("models/hero.glb");
  });
});

describe("serviceWorkerStrategy", () => {
  it("has caching strategies", () => {
    const sw = serviceWorkerStrategy();
    expect(sw.cacheName).toBeDefined();
    expect(sw.runtimeCaching.length).toBeGreaterThan(3);
  });

  it("caches models with CacheFirst", () => {
    const sw = serviceWorkerStrategy();
    const modelRule = sw.runtimeCaching.find(r => r.urlPattern.test("model.glb"));
    expect(modelRule?.handler).toBe("CacheFirst");
  });
});
