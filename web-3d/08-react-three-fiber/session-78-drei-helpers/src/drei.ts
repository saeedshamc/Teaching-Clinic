/** drei helpers ecosystem for React Three Fiber. */

/** drei helper categories. */
export const DREI_CATEGORIES = {
  controls: {
    name: "Controls",
    helpers: ["OrbitControls", "MapControls", "TrackballControls", "FlyControls", "PointerLockControls"],
    use: "Camera navigation",
  },
  loaders: {
    name: "Loaders",
    helpers: ["useGLTF", "useTexture", "useLoader", "useFBX", "useDRACO"],
    use: "Asset loading",
  },
  helpers: {
    name: "Helpers",
    helpers: ["Grid", "AxesHelper", "Stats", "GizmoHelper", "Html", "Billboard", "Text", "RoundedBox", "Center"],
    use: "Visual aids and utilities",
  },
  environments: {
    name: "Environments",
    helpers: ["Environment", "Lightformer", "ContactShadows", "AccumulativeShadows"],
    use: "Lighting and shadows",
  },
  effects: {
    name: "Effects",
    helpers: ["Effects", "Bloom", "DepthOfField", "Noise", "Vignette", "ChromaticAberration"],
    use: "Post-processing",
  },
  physics: {
    name: "Physics",
    helpers: ["Physics", "RigidBody", "CuboidCollider", "SphereCollider"],
    use: "Physics simulation",
  },
};

/** Common drei usage examples. */
export const DREI_EXAMPLES = {
  orbitControls: `
import { OrbitControls } from '@react-three/drei';

<OrbitControls 
  enablePan={true}
  enableZoom={true}
  enableRotate={true}
  minDistance={2}
  maxDistance={20}
  target={[0, 0, 0]}
/>
`,

  useGLTF: `
import { useGLTF } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/model.glb');
  return <primitive object={scene} />;
}

// Preload
useGLTF.preload('/model.glb');
`,

  environment: `
import { Environment, Lightformer } from '@react-three/drei';

<Environment resolution={256}>
  <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
  <Lightformer intensity={1} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[10, 1, 1]} />
</Environment>
`,

  contactShadows: `
import { ContactShadows } from '@react-three/drei';

<ContactShadows 
  position={[0, -1, 0]}
  opacity={0.5}
  scale={10}
  blur={2}
  far={4}
  resolution={256}
  color="#000000"
/>
`,

  html: `
import { Html } from '@react-three/drei';

<mesh>
  <boxGeometry />
  <meshStandardMaterial />
  <Html position={[0, 1, 0]} center distanceFactor={10}>
    <div className="label">Click me!</div>
  </Html>
</mesh>
`,

  text: `
import { Text } from '@react-three/drei';

<Text
  position={[0, 2, 0]}
  fontSize={0.5}
  color="#ffffff"
  anchorX="center"
  anchorY="middle"
>
  Hello 3D World
</Text>
`,
};

/** drei performance tips. */
export const PERFORMANCE_TIPS = [
  {
    tip: "Use useGLTF.preload() for critical models",
    reason: "Prevents loading flicker",
  },
  {
    tip: "Use ContactShadows instead of real shadows for simple scenes",
    reason: "Much faster than shadow maps",
  },
  {
    tip: "Use Environment with low resolution for mobile",
    reason: "Reduces texture memory",
  },
  {
    tip: "Use Html sparingly — it creates DOM elements",
    reason: "DOM elements are expensive",
  },
  {
    tip: "Use Text with troika-three-text for better performance",
    reason: "Faster text rendering",
  },
];
