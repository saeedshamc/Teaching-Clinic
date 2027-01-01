/** React Three Fiber fundamentals — declarative 3D in React. */

/** R3F Canvas props. */
export interface CanvasProps {
  camera?: {
    fov?: number;
    near?: number;
    far?: number;
    position?: [number, number, number];
  };
  gl?: {
    antialias?: boolean;
    alpha?: boolean;
    powerPreference?: "high-performance" | "low-power";
  };
  shadows?: boolean;
  dpr?: number | [number, number];
  frameloop?: "always" | "demand" | "never";
}

/** R3F component patterns. */
export const R3F_PATTERNS = {
  // Basic scene
  basicScene: `
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export function Scene() {
  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <mesh rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>
      <OrbitControls />
    </Canvas>
  );
}
`,

  // With state
  statefulScene: `
import { useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function RotatingBox() {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  useFrame((state, delta) => {
    // Animation logic
  });
  
  return (
    <mesh
      onClick={() => setClicked(!clicked)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? 'orange' : 'hotpink'} />
    </mesh>
  );
}
`,

  // With loader
  modelLoader: `
import { useGLTF } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/model.glb');
  return <primitive object={scene} />;
}

// Preload
useGLTF.preload('/model.glb');
`,
};

/** R3F vs vanilla Three.js comparison. */
export const R3F_VS_THREE = {
  declarative: {
    r3f: "JSX components, declarative",
    three: "Imperative, manual DOM",
  },
  sceneGraph: {
    r3f: "React tree = scene graph",
    three: "Manual object hierarchy",
  },
  state: {
    r3f: "React state/hooks",
    three: "Manual variable management",
  },
  lifecycle: {
    r3f: "React lifecycle + useFrame",
    three: "Manual animate loop",
  },
  events: {
    r3f: "React event handlers",
    three: "Manual raycasting",
  },
  learning: {
    r3f: "Easier for React developers",
    three: "More control, lower level",
  },
};

/** Canvas configuration presets. */
export const CANVAS_PRESETS = {
  default: {
    camera: { position: [5, 5, 5], fov: 50 },
    gl: { antialias: true },
    shadows: true,
    dpr: [1, 2],
  },
  performance: {
    camera: { position: [5, 5, 5], fov: 50 },
    gl: { antialias: false, powerPreference: "high-performance" },
    shadows: false,
    dpr: 1,
  },
  quality: {
    camera: { position: [5, 5, 5], fov: 50 },
    gl: { antialias: true },
    shadows: true,
    dpr: [1, 2],
  },
};

/** Common R3F mistakes. */
export const COMMON_MISTAKES = [
  {
    mistake: "Creating new objects every render",
    solution: "Use useMemo or refs for expensive objects",
    example: "const geometry = useMemo(() => new THREE.BoxGeometry(), [])",
  },
  {
    mistake: "Updating state every frame",
    solution: "Use refs for animation values",
    example: "const ref = useRef(); useFrame(() => { ref.current.rotation.x += 0.01 })",
  },
  {
    mistake: "Not disposing resources",
    solution: "Use useEffect cleanup or drei helpers",
    example: "useEffect(() => () => geometry.dispose(), [geometry])",
  },
  {
    mistake: "Wrong event handling",
    solution: "Use onPointer events, not onClick",
    example: "onPointerOver, onPointerOut, onClick",
  },
];
