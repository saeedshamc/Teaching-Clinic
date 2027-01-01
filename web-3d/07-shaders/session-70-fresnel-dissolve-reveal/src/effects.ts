/** Fresnel, dissolve, and reveal effects for shaders. */
import { Color } from "three";

/** Fresnel effect shader chunks. */
export const FRESNEL_VERTEX = `
  varying vec3 vViewPosition;
  varying vec3 vNormalW;
  #include <worldpos_vertex>
  #include <defaultnormal_vertex>
  vViewPosition = -mvPosition.xyz;
  vNormalW = normalize(transformedNormal);
`;

export const FRESNEL_FRAGMENT = `
  varying vec3 vViewPosition;
  varying vec3 vNormalW;
  uniform vec3 fresnelColor;
  uniform float fresnelPower;
  #include <emissivemap_fragment>
  float fresnel = pow(1.0 - abs(dot(normalize(vViewPosition), normalize(vNormalW))), fresnelPower);
  totalEmissiveRadiance += fresnelColor * fresnel;
`;

/** Dissolve effect shader chunks. */
export const DISSOLVE_VERTEX = `
  varying vec2 vUv;
  #include <uv_vertex>
  vUv = uv;
`;

export const DISSOLVE_FRAGMENT = `
  varying vec2 vUv;
  uniform sampler2D dissolveMap;
  uniform float dissolveProgress;
  uniform vec3 dissolveEdgeColor;
  uniform float dissolveEdgeWidth;

  float dissolveNoise = texture2D(dissolveMap, vUv).r;
  float dissolveEdge = smoothstep(dissolveProgress, dissolveProgress + dissolveEdgeWidth, dissolveNoise);
  float dissolveInside = step(dissolveNoise, dissolveProgress);

  if (dissolveInside < 0.5) discard;

  float edgeGlow = 1.0 - smoothstep(0.0, dissolveEdgeWidth, abs(dissolveNoise - dissolveProgress));
  diffuseColor.rgb = mix(diffuseColor.rgb, dissolveEdgeColor, edgeGlow);
`;

/** Reveal effect (scanline/gradient reveal). */
export const REVEAL_FRAGMENT = `
  varying vec2 vUv;
  uniform float revealProgress;
  uniform vec3 revealColor;
  uniform float revealSoftness;

  float revealEdge = smoothstep(revealProgress - revealSoftness, revealProgress + revealSoftness, vUv.y);
  if (revealEdge < 0.5) discard;
  diffuseColor.rgb = mix(diffuseColor.rgb, revealColor, revealEdge * 0.5);
`;

/** Effect parameters. */
export interface FresnelParams {
  color: [number, number, number];
  power: number;
}

export interface DissolveParams {
  progress: number; // 0-1
  edgeColor: [number, number, number];
  edgeWidth: number;
}

export interface RevealParams {
  progress: number; // 0-1
  color: [number, number, number];
  softness: number;
}

/** Create fresnel effect configuration. */
export function createFresnelEffect(params: FresnelParams) {
  return {
    vertexShader: FRESNEL_VERTEX,
    fragmentShader: FRESNEL_FRAGMENT,
    uniforms: {
      fresnelColor: { value: new Color(...params.color) },
      fresnelPower: { value: params.power },
    },
    injectionPoints: {
      vertex: "worldpos_vertex + defaultnormal_vertex",
      fragment: "emissivemap_fragment",
    },
  };
}

/** Create dissolve effect configuration. */
export function createDissolveEffect(params: DissolveParams) {
  return {
    vertexShader: DISSOLVE_VERTEX,
    fragmentShader: DISSOLVE_FRAGMENT,
    uniforms: {
      dissolveMap: { value: null }, // User must provide noise texture
      dissolveProgress: { value: params.progress },
      dissolveEdgeColor: { value: params.edgeColor },
      dissolveEdgeWidth: { value: params.edgeWidth },
    },
    injectionPoints: {
      vertex: "uv_vertex",
      fragment: "color_fragment",
    },
  };
}

/** Create reveal effect configuration. */
export function createRevealEffect(params: RevealParams) {
  return {
    vertexShader: DISSOLVE_VERTEX,
    fragmentShader: REVEAL_FRAGMENT,
    uniforms: {
      revealProgress: { value: params.progress },
      revealColor: { value: params.color },
      revealSoftness: { value: params.softness },
    },
    injectionPoints: {
      vertex: "uv_vertex",
      fragment: "color_fragment",
    },
  };
}

/** Validate effect parameters. */
export function validateFresnelParams(params: FresnelParams): string[] {
  const issues: string[] = [];
  if (params.power <= 0) issues.push("Power must be > 0");
  if (params.power > 10) issues.push("Power > 10 may look unnatural");
  for (const c of params.color) {
    if (c < 0 || c > 1) issues.push("Color values must be 0-1");
  }
  return issues;
}

export function validateDissolveParams(params: DissolveParams): string[] {
  const issues: string[] = [];
  if (params.progress < 0 || params.progress > 1) issues.push("Progress must be 0-1");
  if (params.edgeWidth <= 0) issues.push("Edge width must be > 0");
  if (params.edgeWidth > 0.5) issues.push("Edge width > 0.5 may look wrong");
  return issues;
}

export function validateRevealParams(params: RevealParams): string[] {
  const issues: string[] = [];
  if (params.progress < 0 || params.progress > 1) issues.push("Progress must be 0-1");
  if (params.softness <= 0) issues.push("Softness must be > 0");
  if (params.softness > 0.5) issues.push("Softness > 0.5 may look blurry");
  return issues;
}
