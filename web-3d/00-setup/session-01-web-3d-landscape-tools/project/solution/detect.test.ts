import { describe, it, expect } from "vitest";
import {
  isSoftwareRenderer,
  pickBackend,
  estimatePerfTier,
  parseGpuInfo,
  qualityForTier,
} from "./detect";

describe("isSoftwareRenderer", () => {
  it("detects SwiftShader", () => {
    expect(isSoftwareRenderer("Google SwiftShader")).toBe(true);
    expect(isSoftwareRenderer("ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device")).toBe(true);
  });
  it("detects llvmpipe/softpipe", () => {
    expect(isSoftwareRenderer("llvmpipe (LLVM 15.0.7, 256 bits)")).toBe(true);
    expect(isSoftwareRenderer("softpipe")).toBe(true);
  });
  it("does not flag real GPUs", () => {
    expect(isSoftwareRenderer("NVIDIA GeForce RTX 4070")).toBe(false);
    expect(isSoftwareRenderer("AMD Radeon RX 7900 XTX")).toBe(false);
    expect(isSoftwareRenderer("Apple M3")).toBe(false);
    expect(isSoftwareRenderer("Intel(R) UHD Graphics 770")).toBe(false);
  });
});

describe("pickBackend", () => {
  it("prefers webgpu", () => {
    expect(pickBackend({ webgl1: true, webgl2: true, webgpu: true })).toBe("webgpu");
  });
  it("falls back to webgl2 then webgl1", () => {
    expect(pickBackend({ webgl1: true, webgl2: true, webgpu: false })).toBe("webgl2");
    expect(pickBackend({ webgl1: true, webgl2: false, webgpu: false })).toBe("webgl1");
  });
  it("returns none when nothing is available", () => {
    expect(pickBackend({ webgl1: false, webgl2: false, webgpu: false })).toBe("none");
  });
});

describe("estimatePerfTier", () => {
  it("is fallback with no backend", () => {
    expect(estimatePerfTier("none", null)).toBe("fallback");
  });
  it("is low for software renderers", () => {
    const gpu = parseGpuInfo("Google", "Google SwiftShader")!;
    expect(estimatePerfTier("webgl2", gpu)).toBe("low");
  });
  it("is high for discrete GPUs", () => {
    const gpu = parseGpuInfo("NVIDIA", "NVIDIA GeForce RTX 4070")!;
    expect(estimatePerfTier("webgl2", gpu)).toBe("high");
  });
  it("is medium when GPU unknown", () => {
    expect(estimatePerfTier("webgl2", null)).toBe("medium");
  });
});

describe("parseGpuInfo", () => {
  it("returns null for no info", () => {
    expect(parseGpuInfo(null, null)).toBeNull();
  });
  it("parses vendor/renderer", () => {
    const gpu = parseGpuInfo("Google Inc.", "ANGLE (NVIDIA, NVIDIA GeForce RTX 3060")!;
    expect(gpu.vendor).toBe("Google Inc.");
    expect(gpu.isSoftware).toBe(false);
  });
});

describe("qualityForTier", () => {
  it("high tier allows full quality", () => {
    const q = qualityForTier("high");
    expect(q.pixelRatioCap).toBe(2);
    expect(q.shadows).toBe(true);
    expect(q.postProcessing).toBe(true);
  });
  it("fallback disables everything expensive", () => {
    const q = qualityForTier("fallback");
    expect(q.maxLights).toBe(0);
    expect(q.shadows).toBe(false);
    expect(q.postProcessing).toBe(false);
  });
  it("tiers are monotonically decreasing in quality", () => {
    const order = ["high", "medium", "low", "fallback"] as const;
    const caps = order.map((t) => qualityForTier(t).pixelRatioCap);
    expect(caps).toEqual([...caps].sort((a, b) => b - a));
  });
});
