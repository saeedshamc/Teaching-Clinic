// Lighting design, mood & color — three-point lighting, color grading, mood palettes.

export interface LightSetup {
  key: { position: [number, number, number]; intensity: number; color: string };
  fill: { position: [number, number, number]; intensity: number; color: string };
  rim: { position: [number, number, number]; intensity: number; color: string };
}

// Classic three-point lighting for 3D scenes.
export const THREE_POINT_LIGHTING: LightSetup = {
  key: { position: [5, 8, 5], intensity: 1.5, color: '#ffffff' },
  fill: { position: [-5, 3, 3], intensity: 0.6, color: '#a0c8ff' },
  rim: { position: [0, 5, -8], intensity: 1.0, color: '#ffffff' },
};

// Mood presets for different emotional tones.
export interface MoodPreset {
  name: string;
  description: string;
  ambient: number;
  keyIntensity: number;
  fillIntensity: number;
  rimIntensity: number;
  colorTemp: 'warm' | 'neutral' | 'cool';
  saturation: number; // 0-1
  contrast: number;   // 0-1
  fogColor?: string;
  fogDensity?: number;
}

export const MOOD_PRESETS: MoodPreset[] = [
  {
    name: 'Dramatic',
    description: 'High contrast, moody, cinematic',
    ambient: 0.1, keyIntensity: 2.0, fillIntensity: 0.2, rimIntensity: 1.5,
    colorTemp: 'cool', saturation: 0.7, contrast: 0.9,
  },
  {
    name: 'Warm & Cozy',
    description: 'Golden hour, inviting, comfortable',
    ambient: 0.3, keyIntensity: 1.2, fillIntensity: 0.5, rimIntensity: 0.5,
    colorTemp: 'warm', saturation: 0.8, contrast: 0.6,
  },
  {
    name: 'Cool & Tech',
    description: 'Blue tones, futuristic, clinical',
    ambient: 0.2, keyIntensity: 1.0, fillIntensity: 0.4, rimIntensity: 1.0,
    colorTemp: 'cool', saturation: 0.5, contrast: 0.7,
  },
  {
    name: 'Mystical',
    description: 'Purple/teal, ethereal, otherworldly',
    ambient: 0.15, keyIntensity: 0.8, fillIntensity: 0.3, rimIntensity: 1.2,
    colorTemp: 'cool', saturation: 0.9, contrast: 0.8,
    fogColor: '#1a0a2e', fogDensity: 0.02,
  },
  {
    name: 'Natural',
    description: 'Soft, realistic, balanced',
    ambient: 0.4, keyIntensity: 1.0, fillIntensity: 0.6, rimIntensity: 0.4,
    colorTemp: 'neutral', saturation: 0.7, contrast: 0.5,
  },
];

// --- Color temperature ---

export function colorTempToRGB(temp: 'warm' | 'neutral' | 'cool'): [number, number, number] {
  switch (temp) {
    case 'warm': return [1.0, 0.9, 0.8];   // ~3000K
    case 'neutral': return [1.0, 1.0, 1.0]; // ~6500K
    case 'cool': return [0.8, 0.9, 1.0];    // ~10000K
  }
}

// --- Color grading ---

export interface ColorGrade {
  exposure: number;    // 0.5-2.0
  contrast: number;    // 0.5-2.0
  saturation: number;  // 0-2.0
  temperature: number; // -1 (cool) to +1 (warm)
  tint: number;        // -1 (green) to +1 (magenta)
}

export const COLOR_GRADES: ColorGrade[] = [
  { exposure: 1.0, contrast: 1.0, saturation: 1.0, temperature: 0, tint: 0 }, // neutral
  { exposure: 1.1, contrast: 1.2, saturation: 0.9, temperature: -0.2, tint: 0.1 }, // cinematic
  { exposure: 0.9, contrast: 0.9, saturation: 1.2, temperature: 0.3, tint: -0.1 }, // vibrant
  { exposure: 1.0, contrast: 1.5, saturation: 0.7, temperature: -0.3, tint: 0 }, // noir
];

// --- Light type recommendations ---

export interface LightRecommendation {
  scenario: string;
  lights: string[];
  notes: string;
}

export const LIGHT_RECOMMENDATIONS: LightRecommendation[] = [
  { scenario: 'Product viewer', lights: ['key', 'fill', 'rim'], notes: 'Three-point for depth' },
  { scenario: 'Outdoor scene', lights: ['directional (sun)', 'hemisphere (sky/ground)'], notes: 'Natural lighting' },
  { scenario: 'Interior', lights: ['point/spot lights', 'ambient'], notes: 'Multiple sources' },
  { scenario: 'Dramatic portrait', lights: ['key (hard)', 'rim (strong)'], notes: 'High contrast' },
  { scenario: 'Soft/mood', lights: ['ambient', 'fill only'], notes: 'Low contrast' },
];

// --- Shadow quality ---

export interface ShadowConfig {
  mapSize: number;
  bias: number;
  radius: number;
  cameraNear: number;
  cameraFar: number;
}

export const SHADOW_PRESETS: Record<'low' | 'medium' | 'high', ShadowConfig> = {
  low: { mapSize: 512, bias: -0.001, radius: 1, cameraNear: 0.5, cameraFar: 50 },
  medium: { mapSize: 1024, bias: -0.0005, radius: 2, cameraNear: 0.5, cameraFar: 100 },
  high: { mapSize: 2048, bias: -0.0002, radius: 4, cameraNear: 0.1, cameraFar: 200 },
};

// --- Mood analysis ---

export function analyzeMood(preset: MoodPreset): {
  contrastRatio: number;
  warmth: number;
  energy: number;
} {
  const contrastRatio = preset.keyIntensity / Math.max(preset.fillIntensity, 0.01);
  const warmth = preset.colorTemp === 'warm' ? 1 : preset.colorTemp === 'neutral' ? 0.5 : 0;
  const energy = (preset.keyIntensity + preset.rimIntensity) / 2;
  return { contrastRatio, warmth, energy };
}
