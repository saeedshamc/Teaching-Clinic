/**
 * Web 3D feature detection utilities.
 * Pure functions — testable in Node/Vitest without a DOM.
 */

export interface GpuInfo {
  vendor: string;
  renderer: string;
  isSoftware: boolean;
}

export interface FeatureReport {
  webgl1: boolean;
  webgl2: boolean;
  webgpu: boolean;
  gpu: GpuInfo | null;
  recommendedBackend: "webgpu" | "webgl2" | "webgl1" | "none";
}

const SOFTWARE_RENDERERS = [
  "swiftshader",
  "llvmpipe",
  "softpipe",
  "mesa offscreen",
  "google swiftshader",
];

/** Check if a renderer string indicates a software (non-GPU) renderer. */
export function isSoftwareRenderer(renderer: string): boolean {
  const lower = renderer.toLowerCase();
  return SOFTWARE_RENDERERS.some((s) => lower.includes(s));
}

/** Choose the best available rendering backend. */
export function pickBackend(report: Pick<FeatureReport, "webgl1" | "webgl2" | "webgpu">): FeatureReport["recommendedBackend"] {
  if (report.webgpu) return "webgpu";
  if (report.webgl2) return "webgl2";
  if (report.webgl1) return "webgl1";
  return "none";
}

/** Performance tier based on GPU info and backend. */
export type PerfTier = "high" | "medium" | "low" | "fallback";

export function estimatePerfTier(
  backend: FeatureReport["recommendedBackend"],
  gpu: GpuInfo | null
): PerfTier {
  if (backend === "none") return "fallback";
  if (!gpu) return "medium";
  if (gpu.isSoftware) return "low";
  const r = gpu.renderer.toLowerCase();
  if (r.includes("nvidia") || r.includes("radeon") || r.includes("apple gpu")) {
    return "high";
  }
  return "medium";
}

/** Parse a WebGL debug renderer info string into GpuInfo. */
export function parseGpuInfo(vendor: string | null, renderer: string | null): GpuInfo | null {
  if (!vendor && !renderer) return null;
  const r = renderer ?? "unknown";
  return {
    vendor: vendor ?? "unknown",
    renderer: r,
    isSoftware: isSoftwareRenderer(r),
  };
}

/** Recommended quality settings for a perf tier. */
export function qualityForTier(tier: PerfTier): {
  pixelRatioCap: number;
  maxLights: number;
  shadows: boolean;
  postProcessing: boolean;
} {
  switch (tier) {
    case "high":
      return { pixelRatioCap: 2, maxLights: 8, shadows: true, postProcessing: true };
    case "medium":
      return { pixelRatioCap: 1.5, maxLights: 4, shadows: true, postProcessing: false };
    case "low":
      return { pixelRatioCap: 1, maxLights: 2, shadows: false, postProcessing: false };
    case "fallback":
      return { pixelRatioCap: 1, maxLights: 0, shadows: false, postProcessing: false };
  }
}
