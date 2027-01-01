/** R3F postprocessing with @react-three/postprocessing. */

/** Postprocessing effects available in R3F. */
export const POSTPROCESSING_EFFECTS = {
  bloom: {
    name: "Bloom",
    component: "Bloom",
    props: ["intensity", "luminanceThreshold", "luminanceSmoothing", "mipmapBlur"],
    example: `<Bloom intensity={0.5} luminanceThreshold={0.2} mipmapBlur />`,
  },
  depthOfField: {
    name: "Depth of Field",
    component: "DepthOfField",
    props: ["focusDistance", "focalLength", "bokehScale"],
    example: `<DepthOfField focusDistance={0} focalLength={0.02} bokehScale={2} />`,
  },
  noise: {
    name: "Noise",
    component: "Noise",
    props: ["premultiply"],
    example: `<Noise premultiply />`,
  },
  vignette: {
    name: "Vignette",
    component: "Vignette",
    props: ["offset", "darkness"],
    example: `<Vignette offset={0.3} darkness={0.7} />`,
  },
  chromaticAberration: {
    name: "Chromatic Aberration",
    component: "ChromaticAberration",
    props: ["offset", "radialModulation", "modulationOffset"],
    example: `<ChromaticAberration offset={[0.02, 0.02]} />`,
  },
  brightnessContrast: {
    name: "Brightness & Contrast",
    component: "BrightnessContrast",
    props: ["brightness", "contrast"],
    example: `<BrightnessContrast brightness={0.1} contrast={0.2} />`,
  },
  hueSaturation: {
    name: "Hue & Saturation",
    component: "HueSaturation",
    props: ["hue", "saturation"],
    example: `<HueSaturation hue={0.1} saturation={0.2} />`,
  },
  sepia: {
    name: "Sepia",
    component: "Sepia",
    props: [],
    example: `<Sepia />`,
  },
  grayscale: {
    name: "Grayscale",
    component: "Grayscale",
    props: ["mix"],
    example: `<Grayscale mix={0.5} />`,
  },
  dotScreen: {
    name: "Dot Screen",
    component: "DotScreen",
    props: ["angle", "scale"],
    example: `<DotScreen angle={Math.PI * 0.25} scale={1.5} />`,
  },
  glitch: {
    name: "Glitch",
    component: "Glitch",
    props: ["delay", "duration", "strength", "mode"],
    example: `<Glitch delay={[1.5, 3.5]} duration={[0.6, 1.0]} strength={0.3} />`,
  },
  scanline: {
    name: "Scanline",
    component: "Scanline",
    props: ["density"],
    example: `<Scanline density={1.25} />`,
  },
  pixelation: {
    name: "Pixelation",
    component: "Pixelation",
    props: ["granularity"],
    example: `<Pixelation granularity={6} />`,
  },
};

/** Postprocessing usage patterns. */
export const POSTPROCESSING_PATTERNS = {
  // Basic EffectComposer
  basic: `
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

<Canvas>
  <mesh>...</mesh>
  <EffectComposer>
    <Bloom intensity={0.5} luminanceThreshold={0.2} />
    <Vignette offset={0.3} darkness={0.7} />
  </EffectComposer>
</Canvas>
`,

  // With SMAA
  withSMAA: `
import { EffectComposer, SMAA, Bloom } from '@react-three/postprocessing';

<EffectComposer multisampling={0}>
  <SMAA />
  <Bloom intensity={0.5} />
</EffectComposer>
`,

  // With custom shader
  customShader: `
import { EffectComposer, ShaderPass } from '@react-three/postprocessing';
import { ShaderPass } from 'postprocessing';

const CustomShader = {
  uniforms: new Map([
    ['intensity', new Uniform(0.5)]
  ]),
  vertexShader: '...',
  fragmentShader: '...',
};

<EffectComposer>
  <ShaderPass shader={CustomShader} />
</EffectComposer>
`,

  // Performance optimization
  performance: `
// Disable postprocessing on low-end devices
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

<Canvas>
  <mesh>...</mesh>
  {!isMobile && (
    <EffectComposer>
      <Bloom intensity={0.5} />
      <Vignette />
    </EffectComposer>
  )}
</Canvas>
`,
};

/** Postprocessing performance notes. */
export const PERFORMANCE_NOTES = [
  {
    note: "Each effect adds a render pass",
    impact: "Performance cost per effect",
  },
  {
    note: "Bloom is expensive — use mipmapBlur for performance",
    impact: "Bloom with mipmapBlur is faster",
  },
  {
    note: "DepthOfField is very expensive",
    impact: "Avoid on mobile or use bokehScale=0",
  },
  {
    note: "Disable postprocessing on mobile if possible",
    impact: "Significant performance gain",
  },
  {
    note: "Use multisampling={0} with SMAA for better performance",
    impact: "SMAA is faster than MSAA",
  },
];
