import { describe, it, expect } from "vitest";
import {
  estimateTextureSize, recommendTextureFormat, isPowerOfTwo,
  optimalTextureSize, isKTX2, textureBudget,
} from "./ktx2";

describe("estimateTextureSize", () => {
  it("estimates PNG size", () => {
    const size = estimateTextureSize(1024, 1024, "png");
    expect(size).toBe(1024 * 1024 * 4);
  });

  it("KTX2 is much smaller", () => {
    const pngSize = estimateTextureSize(1024, 1024, "png");
    const ktx2Size = estimateTextureSize(1024, 1024, "ktx2-etc1s");
    expect(ktx2Size).toBeLessThan(pngSize / 10);
  });
});

describe("recommendTextureFormat", () => {
  it("recommends UASTC for normal maps", () => {
    const result = recommendTextureFormat({ type: "normal" });
    expect(result.format).toBe("ktx2-uastc");
  });

  it("recommends ETC1S for baseColor", () => {
    const result = recommendTextureFormat({ type: "baseColor" });
    expect(result.format).toBe("ktx2-etc1s");
  });

  it("recommends UASTC for HDR", () => {
    const result = recommendTextureFormat({ type: "baseColor", isHDR: true });
    expect(result.format).toBe("ktx2-uastc");
  });
});

describe("isPowerOfTwo", () => {
  it("detects powers of two", () => {
    expect(isPowerOfTwo(1024)).toBe(true);
    expect(isPowerOfTwo(1000)).toBe(false);
    expect(isPowerOfTwo(512)).toBe(true);
  });
});

describe("optimalTextureSize", () => {
  it("returns power of two", () => {
    const size = optimalTextureSize(500, 2);
    expect(isPowerOfTwo(size)).toBe(true);
  });

  it("caps at 4096", () => {
    const size = optimalTextureSize(5000, 2);
    expect(size).toBeLessThanOrEqual(4096);
  });
});

describe("isKTX2", () => {
  it("detects KTX2 magic bytes", () => {
    const magic = [0xAB, 0x4B, 0x54, 0x58, 0x20, 0x32, 0x30, 0xBB, 0x0D, 0x0A, 0x1A, 0x0A];
    const buffer = new ArrayBuffer(12);
    const bytes = new Uint8Array(buffer);
    magic.forEach((b, i) => bytes[i] = b);
    expect(isKTX2(buffer)).toBe(true);
  });
});

describe("textureBudget", () => {
  it("calculates reasonable budget", () => {
    const result = textureBudget(2048, 512); // 2GB VRAM, 512MB other
    expect(result.textureBudgetMB).toBeGreaterThan(0);
    expect(result.recommendedTextures).toBeGreaterThan(0);
  });
});
