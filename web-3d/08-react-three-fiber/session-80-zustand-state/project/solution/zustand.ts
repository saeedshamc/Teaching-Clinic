/** Zustand state management for 3D in React. */

/** Zustand store pattern for 3D scenes. */
export const ZUSTAND_PATTERNS = {
  // Basic store
  basicStore: `
import { create } from 'zustand';

interface SceneState {
  // UI state
  selectedObject: string | null;
  hoveredObject: string | null;
  isPaused: boolean;
  
  // 3D state
  cameraPosition: [number, number, number];
  targetPosition: [number, number, number];
  
  // Actions
  selectObject: (id: string | null) => void;
  hoverObject: (id: string | null) => void;
  togglePause: () => void;
  setCameraPosition: (pos: [number, number, number]) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  selectedObject: null,
  hoveredObject: null,
  isPaused: false,
  cameraPosition: [5, 5, 5],
  targetPosition: [0, 0, 0],
  
  selectObject: (id) => set({ selectedObject: id }),
  hoverObject: (id) => set({ hoveredObject: id }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  setCameraPosition: (pos) => set({ cameraPosition: pos }),
}));
`,

  // Store with persistence
  persistentStore: `
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  quality: 'low' | 'medium' | 'high';
  shadows: boolean;
  antialias: boolean;
  
  setQuality: (q: 'low' | 'medium' | 'high') => void;
  toggleShadows: () => void;
  toggleAntialias: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      quality: 'high',
      shadows: true,
      antialias: true,
      
      setQuality: (q) => set({ quality: q }),
      toggleShadows: () => set((s) => ({ shadows: !s.shadows })),
      toggleAntialias: () => set((s) => ({ antialias: !s.antialias })),
    }),
    { name: 'scene-settings' }
  )
);
`,

  // Store with selectors
  selectorStore: `
import { create } from 'zustand';

interface InventoryState {
  items: Record<string, { name: string; count: number }>;
  addItem: (id: string, name: string) => void;
  removeItem: (id: string) => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  items: {},
  addItem: (id, name) => set((state) => ({
    items: {
      ...state.items,
      [id]: { name, count: (state.items[id]?.count || 0) + 1 }
    }
  })),
  removeItem: (id) => set((state) => ({
    items: {
      ...state.items,
      [id]: { ...state.items[id], count: state.items[id].count - 1 }
    }
  })),
}));

// Usage with selector
function ItemCount({ id }: { id: string }) {
  const count = useInventoryStore((state) => state.items[id]?.count || 0);
  return <div>Count: {count}</div>;
}
`,
};

/** Zustand vs React Context vs Redux. */
export const STATE_COMPARISON = {
  zustand: {
    name: "Zustand",
    bundleSize: "~1KB",
    boilerplate: "Minimal",
    selectors: "Built-in",
    devtools: "Yes",
    bestFor: "Most React apps",
  },
  context: {
    name: "React Context",
    bundleSize: "0KB (built-in)",
    boilerplate: "Medium",
    selectors: "Manual",
    devtools: "No",
    bestFor: "Simple state, prop drilling alternative",
  },
  redux: {
    name: "Redux",
    bundleSize: "~10KB+",
    boilerplate: "High",
    selectors: "reselect",
    devtools: "Yes",
    bestFor: "Complex apps, time-travel debugging",
  },
  jotai: {
    name: "Jotai",
    bundleSize: "~3KB",
    boilerplate: "Minimal",
    selectors: "Built-in",
    devtools: "Yes",
    bestFor: "Atomic state management",
  },
};

/** 3D-specific state patterns. */
export const THREE_D_STATE = {
  // Selection state
  selection: `
    interface SelectionState {
      selectedId: string | null;
      hoveredId: string | null;
      select: (id: string | null) => void;
      hover: (id: string | null) => void;
    }
  `,

  // Camera state
  camera: `
    interface CameraState {
      position: [number, number, number];
      target: [number, number, number];
      setPosition: (pos: [number, number, number]) => void;
      setTarget: (target: [number, number, number]) => void;
    }
  `,

  // Animation state
  animation: `
    interface AnimationState {
      isPlaying: boolean;
      currentTime: number;
      speed: number;
      play: () => void;
      pause: () => void;
      setTime: (t: number) => void;
      setSpeed: (s: number) => void;
    }
  `,

  // Settings state
  settings: `
    interface SettingsState {
      quality: 'low' | 'medium' | 'high';
      shadows: boolean;
      antialias: boolean;
      pixelRatio: number;
    }
  `,
};

/** Zustand best practices for 3D. */
export const BEST_PRACTICES = [
  {
    practice: "Use selectors to prevent unnecessary re-renders",
    example: "const selected = useStore((s) => s.selectedId);",
    reason: "Only re-renders when selected value changes",
  },
  {
    practice: "Keep 3D objects out of state",
    example: "Store IDs, not THREE.Object3D instances",
    reason: "Objects are mutable and don't serialize well",
  },
  {
    practice: "Use refs for per-frame values",
    example: "const position = useRef([0, 0, 0]);",
    reason: "State updates cause re-renders",
  },
  {
    practice: "Separate UI state from 3D state",
    example: "useUIStore for panels, useSceneStore for 3D",
    reason: "Clearer separation of concerns",
  },
  {
    practice: "Use persist middleware for settings",
    example: "persist((set) => ({ quality: 'high' }), { name: 'settings' })",
    reason: "Remember user preferences",
  },
];
