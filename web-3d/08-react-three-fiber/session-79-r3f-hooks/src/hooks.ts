/** R3F hooks — useFrame, useThree, useLoader and lifecycle. */

/** R3F hooks reference. */
export const R3F_HOOKS = {
  useFrame: {
    signature: "useFrame((state, delta) => { ... }, priority?)",
    description: "Runs every frame — animation loop",
    params: {
      state: "RootState — camera, scene, gl, etc.",
      delta: "Time since last frame (seconds)",
      priority: "Render order (lower = earlier, default 0)",
    },
    example: `
      useFrame((state, delta) => {
        meshRef.current.rotation.x += delta;
      });
    `,
    tips: [
      "Use delta for frame-rate independent animation",
      "Use refs instead of state for per-frame updates",
      "Priority controls render order",
      "Runs inside Canvas only",
    ],
  },
  useThree: {
    signature: "const { camera, scene, gl, size, viewport } = useThree()",
    description: "Access Three.js context inside Canvas",
    returns: {
      camera: "THREE.Camera",
      scene: "THREE.Scene",
      gl: "THREE.WebGLRenderer",
      size: "{ width, height } — canvas size",
      viewport: "{ width, height, factor } — viewport info",
      pointer: "{ x, y } — normalized pointer position",
      clock: "THREE.Clock",
    },
    example: `
      const { camera, scene, size } = useThree();
      // Access and modify scene/camera
    `,
    tips: [
      "Must be used inside Canvas",
      "Re-renders on state changes",
      "Use for camera/scene manipulation",
    ],
  },
  useLoader: {
    signature: "const data = useLoader(Loader, url, extensions?)",
    description: "Load assets with Suspense support",
    params: {
      Loader: "THREE loader class (GLTFLoader, TextureLoader, etc.)",
      url: "Asset URL(s)",
      extensions: "Optional loader extensions (DRACOLoader, etc.)",
    },
    example: `
      const gltf = useLoader(GLTFLoader, '/model.glb');
      const texture = useLoader(TextureLoader, '/texture.jpg');
    `,
    tips: [
      "Suspense-compatible — use with <Suspense>",
      "Caches loaded assets automatically",
      "Supports multiple URLs (array)",
      "Use useGLTF/useTexture for convenience",
    ],
  },
};

/** Hook usage patterns. */
export const HOOK_PATTERNS = {
  // Animation with useFrame
  animation: `
    const meshRef = useRef<THREE.Mesh>(null);
    
    useFrame((state, delta) => {
      if (meshRef.current) {
        meshRef.current.rotation.x += delta * 0.5;
        meshRef.current.rotation.y += delta;
      }
    });
    
    return <mesh ref={meshRef}>...</mesh>;
  `,

  // Camera control with useThree
  cameraControl: `
    const { camera } = useThree();
    
    useFrame((state, delta) => {
      camera.position.lerp(targetPosition, delta * 2);
      camera.lookAt(0, 0, 0);
    });
  `,

  // Asset loading with useLoader
  assetLoading: `
    function Model() {
      const gltf = useLoader(GLTFLoader, '/model.glb');
      return <primitive object={gltf.scene} />;
    }
    
    // With Suspense
    <Suspense fallback={<LoadingSpinner />}>
      <Model />
    </Suspense>
  `,

  // Responsive sizing
  responsiveSize: `
    const { size } = useThree();
    
    // size.width, size.height update on resize
    const scale = Math.min(size.width, size.height) / 10;
    
    return <mesh scale={scale}>...</mesh>;
  `,
};

/** Hook dependencies and when to use. */
export const HOOK_GUIDE = {
  useFrame: {
    when: "Per-frame animation, physics updates, camera movement",
    frequency: "Every frame (60fps typical)",
    alternatives: "requestAnimationFrame (outside Canvas)",
  },
  useThree: {
    when: "Access scene, camera, renderer, size, pointer",
    frequency: "On state changes",
    alternatives: "Context API (manual)",
  },
  useLoader: {
    when: "Load GLB, textures, other assets",
    frequency: "Once per asset (cached)",
    alternatives: "useGLTF, useTexture (convenience wrappers)",
  },
  useGLTF: {
    when: "Load GLB/GLTF models specifically",
    frequency: "Once per model (cached)",
    alternatives: "useLoader(GLTFLoader, url)",
  },
  useTexture: {
    when: "Load textures (images)",
    frequency: "Once per texture (cached)",
    alternatives: "useLoader(TextureLoader, url)",
  },
};

/** Common hook mistakes. */
export const HOOK_MISTAKES = [
  {
    mistake: "Using useFrame outside Canvas",
    solution: "useFrame only works inside <Canvas>",
    example: "Move hook inside Canvas children",
  },
  {
    mistake: "Updating React state in useFrame",
    solution: "Use refs for per-frame values",
    example: "const ref = useRef(); useFrame(() => { ref.current.rotation.x += delta })",
  },
  {
    mistake: "Not using delta for animation",
    solution: "Always use delta for frame-rate independence",
    example: "rotation.x += delta * speed (not += 0.01)",
  },
  {
    mistake: "useThree in non-Canvas component",
    solution: "useThree requires Canvas context",
    example: "Wrap component inside <Canvas>",
  },
];
