/**
 * Browser-side detection: run inside index.html or a module.
 * Creates offscreen canvases to probe WebGL/WebGPU support.
 */
import {
  FeatureReport,
  GpuInfo,
  estimatePerfTier,
  pickBackend,
  parseGpuInfo,
  qualityForTier,
} from "./detect";

const GL_EXT = "WEBGL_debug_renderer_info";

export function detectFeatures(): FeatureReport {
  const canvas = document.createElement("canvas");

  let webgl1 = false;
  let webgl2 = false;
  let gpu: GpuInfo | null = null;

  const gl2 = canvas.getContext("webgl2");
  webgl2 = !!gl2;
  const gl1 = gl2 ?? canvas.getContext("webgl") ?? canvas.getContext("experimental-webgl");
  webgl1 = !!gl1;

  if (gl1) {
    const ext = gl1.getExtension(GL_EXT);
    if (ext) {
      const info = gl1.getParameter(ext.UNMASKED_VENDOR_WEBGL);
      const rend = gl1.getParameter(ext.UNMASKED_RENDERER_WEBGL);
      gpu = parseGpuInfo(info, rend);
    }
  }

  let webgpu = false;
  try {
    // navigator.gpu exists in secure contexts on supporting browsers
    webgpu = typeof navigator !== "undefined" && "gpu" in navigator;
  } catch {
    webgpu = false;
  }

  const report: FeatureReport = {
    webgl1,
    webgl2,
    webgpu,
    gpu,
    recommendedBackend: "none",
  };
  report.recommendedBackend = pickBackend(report);
  return report;
}

/** Apply the recommended quality settings to a renderer-like object. */
export function applyQuality(renderer: {
  setPixelRatio: (n: number) => void;
}, tier: ReturnType<typeof estimatePerfTier>) {
  const q = qualityForTier(tier);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, q.pixelRatioCap));
  return q;
}
