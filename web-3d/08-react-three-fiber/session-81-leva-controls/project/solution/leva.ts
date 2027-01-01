/** Leva controls for tweakable 3D parameters. */

/** Leva control types. */
export const LEVA_CONTROLS = {
  number: {
    type: "number",
    params: ["min", "max", "step", "label"],
    example: `{ value: 0.5, min: 0, max: 1, step: 0.01, label: 'Intensity' }`,
  },
  color: {
    type: "color",
    params: ["label"],
    example: `{ value: '#ff0000', label: 'Color' }`,
  },
  boolean: {
    type: "boolean",
    params: ["label"],
    example: `{ value: true, label: 'Enabled' }`,
  },
  select: {
    type: "select",
    params: ["options", "label"],
    example: `{ value: 'low', options: ['low', 'medium', 'high'], label: 'Quality' }`,
  },
  vector2: {
    type: "vector2",
    params: ["label"],
    example: `{ value: { x: 0, y: 0 }, label: 'Position' }`,
  },
  vector3: {
    type: "vector3",
    params: ["label"],
    example: `{ value: { x: 0, y: 0, z: 0 }, label: 'Position' }`,
  },
  folder: {
    type: "folder",
    params: ["label", "collapsed"],
    example: `{ label: 'Lighting', collapsed: false }`,
  },
  button: {
    type: "button",
    params: ["label", "onClick"],
    example: `{ label: 'Reset', onClick: () => reset() }`,
  },
};

/** Leva usage patterns. */
export const LEVA_PATTERNS = {
  // Basic usage
  basic: `
import { useControls } from 'leva';

function Scene() {
  const { intensity, color, enabled } = useControls({
    intensity: { value: 1, min: 0, max: 2, step: 0.1 },
    color: { value: '#ff0000' },
    enabled: { value: true },
  });
  
  return (
    <Canvas>
      <directionalLight intensity={intensity} color={color} />
      {enabled && <mesh>...</mesh>}
    </Canvas>
  );
}
`,

  // With folders
  folders: `
import { useControls } from 'leva';

function Scene() {
  const { lightIntensity, lightColor } = useControls({
    lighting: {
      lightIntensity: { value: 1, min: 0, max: 2 },
      lightColor: { value: '#ffffff' },
    },
    material: {
      roughness: { value: 0.5, min: 0, max: 1 },
      metalness: { value: 0.0, min: 0, max: 1 },
    },
  });
  
  return <Canvas>...</Canvas>;
}
`,

  // With custom render
  customRender: `
import { useControls, Leva } from 'leva';

function Scene() {
  const controls = useControls({
    intensity: { value: 1, min: 0, max: 2 },
  });
  
  return (
    <>
      <Canvas>...</Canvas>
      <Leva collapsed />
    </>
  );
}
`,

  // With schema
  schema: `
import { useControls } from 'leva';

const schema = {
  position: {
    value: { x: 0, y: 0, z: 0 },
    label: 'Position',
  },
  rotation: {
    value: { x: 0, y: 0, z: 0 },
    label: 'Rotation',
  },
};

function Scene() {
  const { position, rotation } = useControls(schema);
  return <Canvas>...</Canvas>;
}
`,
};

/** Leva + Zustand integration. */
export const LEVA_ZUSTAND = `
import { create } from 'zustand';
import { useControls } from 'leva';

interface SceneSettings {
  quality: 'low' | 'medium' | 'high';
  shadows: boolean;
  antialias: boolean;
  setQuality: (q: 'low' | 'medium' | 'high') => void;
  toggleShadows: () => void;
  toggleAntialias: () => void;
}

export const useSettingsStore = create<SceneSettings>((set) => ({
  quality: 'high',
  shadows: true,
  antialias: true,
  setQuality: (q) => set({ quality: q }),
  toggleShadows: () => set((s) => ({ shadows: !s.shadows })),
  toggleAntialias: () => set((s) => ({ antialias: !s.antialias })),
}));

function SettingsPanel() {
  const { quality, shadows, antialias } = useSettingsStore();
  const setQuality = useSettingsStore((s) => s.setQuality);
  const toggleShadows = useSettingsStore((s) => s.toggleShadows);
  const toggleAntialias = useSettingsStore((s) => s.toggleAntialias);
  
  useControls({
    quality: { value: quality, options: ['low', 'medium', 'high'], onChange: setQuality },
    shadows: { value: shadows, onChange: toggleShadows },
    antialias: { value: antialias, onChange: toggleAntialias },
  });
  
  return null;
}
`;

/** Leva performance notes. */
export const LEVA_PERFORMANCE = [
  {
    note: "Leva is for development/tweaking, not production",
    reason: "UI overhead, not meant for end users",
  },
  {
    note: "Use collapsed mode for cleaner UI",
    reason: "Less visual clutter",
  },
  {
    note: "Group related controls in folders",
    reason: "Better organization",
  },
  {
    note: "Use onChange for expensive updates",
    reason: "Avoid re-renders on every keystroke",
  },
];
