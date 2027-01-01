import { describe, it, expect } from "vitest";
import { GALLERY_ITEMS, GALLERY_CATEGORIES, filterByCategory, filterByDifficulty, searchItems, getGalleryStats } from "./gallery";

describe("GALLERY_ITEMS", () => {
  it("has multiple items", () => {
    expect(GALLERY_ITEMS.length).toBeGreaterThanOrEqual(5);
  });

  it("items have required fields", () => {
    for (const item of GALLERY_ITEMS) {
      expect(item.id).toBeDefined();
      expect(item.name).toBeDefined();
      expect(item.category).toBeDefined();
      expect(item.difficulty).toBeDefined();
    }
  });
});

describe("GALLERY_CATEGORIES", () => {
  it("has all categories", () => {
    expect(GALLERY_CATEGORIES.basics).toBeDefined();
    expect(GALLERY_CATEGORIES.noise).toBeDefined();
    expect(GALLERY_CATEGORIES.lighting).toBeDefined();
    expect(GALLERY_CATEGORIES.distortion).toBeDefined();
    expect(GALLERY_CATEGORIES.advanced).toBeDefined();
  });
});

describe("filterByCategory", () => {
  it("filters by category", () => {
    const basics = filterByCategory(GALLERY_ITEMS, "basics");
    expect(basics.length).toBeGreaterThan(0);
    expect(basics.every(i => i.category === "basics")).toBe(true);
  });
});

describe("filterByDifficulty", () => {
  it("filters by difficulty", () => {
    const easy = filterByDifficulty(GALLERY_ITEMS, "Easy");
    expect(easy.every(i => i.difficulty === "Easy")).toBe(true);
  });
});

describe("searchItems", () => {
  it("searches by name", () => {
    const results = searchItems(GALLERY_ITEMS, "gradient");
    expect(results.some(i => i.name.toLowerCase().includes("gradient"))).toBe(true);
  });

  it("searches by description", () => {
    const results = searchItems(GALLERY_ITEMS, "noise");
    expect(results.length).toBeGreaterThan(0);
  });

  it("returns empty for no match", () => {
    const results = searchItems(GALLERY_ITEMS, "xyz123");
    expect(results).toHaveLength(0);
  });
});

describe("getGalleryStats", () => {
  it("returns correct stats", () => {
    const stats = getGalleryStats(GALLERY_ITEMS);
    expect(stats.total).toBe(GALLERY_ITEMS.length);
    expect(stats.byCategory.basics).toBeGreaterThan(0);
    expect(stats.byDifficulty.Easy).toBeGreaterThan(0);
  });
});
