import * as THREE from "three";

/** Color management utilities for correct rendering. */

export const TONE_MAPPINGS = {
  NoToneMapping: THREE.NoToneMapping,
  LinearToneMapping: THREE.LinearToneMapping,
  ReinhardToneMapping: THREE.ReinhardToneMapping,
  CineonToneMapping: THREE.CineonToneMapping,
  ACESFilmicToneMapping: THREE.ACESFilmicToneMapping,
  AgXToneMapping: THREE.AgXToneMapping,
  NeutralToneMapping: THREE.NeutralToneMapping,
} as const;

export const COLOR_SPACES = {
  SRGB: THREE.SRGBColorSpace,
  Linear: THREE.LinearSRGBColorSpace,
  DisplayP3: THREE.DisplayP3ColorSpace,
} as const;

/** Configure renderer for correct color output. */
export function configureColorManagement(renderer: THREE.WebGLRenderer): void {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
}

/** Create a color from hex with correct color space handling. */
export function createColor(hex: number | string): THREE.Color {
  const color = new THREE.Color(hex);
  color.convertSRGBToLinear(); // Three.js r152+ expects linear internally
  return color;
}

/** Create a color without conversion (for debugging). */
export function createColorRaw(hex: number | string): THREE.Color {
  return new THREE.Color(hex);
}

/** Convert between color spaces. */
export function srgbToLinear(hex: number): THREE.Color {
  const c = new THREE.Color(hex);
  c.convertSRGBToLinear();
  return c;
}

export function linearToSRGB(hex: number): THREE.Color {
  const c = new THREE.Color(hex);
  c.convertLinearToSRGB();
  return c;
}

/** Get tone mapping info for UI display. */
export function toneMappingInfo(): Array<{ name: string; value: number; desc: string }> {
  return [
    { name: "NoToneMapping", value: THREE.NoToneMapping, desc: "Raw values, can clip" },
    { name: "ACESFilmic", value: THREE.ACESFilmicToneMapping, desc: "Film-like, recommended" },
    { name: "AgX", value: THREE.AgXToneMapping, desc: "Modern, filmic" },
    { name: "Neutral", value: THREE.NeutralToneMapping, desc: "Preserves hue" },
    { name: "Reinhard", value: THREE.ReinhardToneMapping, desc: "Simple, older" },
  ];
}

/** Calculate perceived brightness (luminance). */
export function luminance(color: THREE.Color): number {
  return 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;
}

/** Check if color is "warm" or "cool". */
export function colorTemperature(color: THREE.Color): "warm" | "cool" | "neutral" {
  const r = color.r, b = color.b;
  if (r > b * 1.2) return "warm";
  if (b > r * 1.2) return "cool";
  return "neutral";
}

/** Blend two colors with t. */
export function blendColors(c1: THREE.Color, c2: THREE.Color, t: number): THREE.Color {
  return c1.clone().lerp(c2, t);
}
