import * as THREE from "three";

/** Render targets, clipping planes and stencil helpers. */

/** Create a render target with depth texture for post-processing. */
export function createRenderTarget(
  width: number,
  height: number,
  options: {
    depthTexture?: boolean;
    samples?: number;
    type?: THREE.TextureDataType;
  } = {}
): THREE.WebGLRenderTarget {
  const rt = new THREE.WebGLRenderTarget(width, height, {
    samples: options.samples ?? 4,
    type: options.type ?? THREE.HalfFloatType,
  });

  if (options.depthTexture) {
    rt.depthTexture = new THREE.DepthTexture(width, height);
  }

  return rt;
}

/** Render scene to texture — for mirrors, portals, etc. */
export function renderToTexture(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  target: THREE.WebGLRenderTarget
): THREE.Texture {
  renderer.setRenderTarget(target);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  return target.texture;
}

/** Create a mirror — render scene from reflected camera. */
export function createMirror(
  scene: THREE.Scene,
  camera: THREE.Camera,
  width = 512,
  height = 512
): { mesh: THREE.Mesh; update: () => void } {
  const renderTarget = createRenderTarget(width, height);
  const mirrorCamera = camera.clone();

  const geometry = new THREE.PlaneGeometry(10, 5);
  const material = new THREE.MeshBasicMaterial({
    map: renderTarget.texture,
  });
  const mesh = new THREE.Mesh(geometry, material);

  function update(): void {
    // Reflect camera position across mirror plane
    // Simplified — real impl needs proper reflection math
    mesh.updateMatrixWorld();
    const mirrorWorldPosition = new THREE.Vector3();
    mesh.getWorldPosition(mirrorWorldPosition);

    // Reflect camera
    const reflectedPos = camera.position.clone();
    reflectedPos.y = 2 * mirrorWorldPosition.y - reflectedPos.y;
    mirrorCamera.position.copy(reflectedPos);
    mirrorCamera.lookAt(mirrorWorldPosition);

    renderToTexture(renderer, scene, mirrorCamera, renderTarget);
  }

  return { mesh, update };
}

/** Clipping plane helpers. */
export function createClippingPlane(
  normal: THREE.Vector3,
  constant: number
): THREE.Plane {
  return new THREE.Plane(normal.normalize(), constant);
}

/** Enable clipping on renderer and materials. */
export function enableClipping(
  renderer: THREE.WebGLRenderer,
  planes: THREE.Plane[]
): void {
  renderer.localClippingEnabled = true;
  // Materials need clippingPlanes set individually
}

/** Apply clipping plane to material. */
export function applyClipping(
  material: THREE.Material,
  planes: THREE.Plane[]
): void {
  material.clippingPlanes = planes;
  material.clipShadows = true;
  material.needsUpdate = true;
}

/** Create a clipping box — clip to a region. */
export function createClippingBox(
  min: THREE.Vector3,
  max: THREE.Vector3
): THREE.Plane[] {
  return [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), -min.x),   // left
    new THREE.Plane(new THREE.Vector3(-1, 0, 0), max.x),  // right
    new THREE.Plane(new THREE.Vector3(0, 1, 0), -min.y),   // bottom
    new THREE.Plane(new THREE.Vector3(0, -1, 0), max.y),  // top
    new THREE.Plane(new THREE.Vector3(0, 0, 1), -min.z),   // near
    new THREE.Plane(new THREE.Vector3(0, 0, -1), max.z),  // far
  ];
}

/** Stencil helpers — for masking, portals, etc. */
export function createStencilMaterial(
  color: number,
  stencilRef = 1,
  stencilFunc = THREE.AlwaysStencilFunc,
  stencilFail = THREE.KeepStencilOp,
  stencilZFail = THREE.KeepStencilOp,
  stencilZPass = THREE.ReplaceStencilOp
): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    stencilRef,
    stencilFunc,
    stencilFail,
    stencilZFail,
    stencilZPass,
    stencilWrite: true,
  });
}

/** Create a stencil mask — defines where other objects can render. */
export function createStencilMask(
  geometry: THREE.BufferGeometry,
  ref = 1
): THREE.Mesh {
  const material = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false,
    stencilRef: ref,
    stencilFunc: THREE.AlwaysStencilFunc,
    stencilFail: THREE.KeepStencilOp,
    stencilZFail: THREE.KeepStencilOp,
    stencilZPass: THREE.ReplaceStencilOp,
    stencilWrite: true,
  });
  return new THREE.Mesh(geometry, material);
}

/** Apply stencil test to material — only render where mask is. */
export function applyStencilTest(
  material: THREE.Material,
  ref = 1,
  func = THREE.EqualStencilFunc
): void {
  material.stencilRef = ref;
  material.stencilFunc = func;
  material.stencilFail = THREE.KeepStencilOp;
  material.stencilZFail = THREE.KeepStencilOp;
  material.stencilZPass = THREE.KeepStencilOp;
  material.stencilWrite = false;
  material.needsUpdate = true;
}

/** Render target with stencil buffer. */
export function createStencilRenderTarget(
  width: number,
  height: number
): THREE.WebGLRenderTarget {
  return new THREE.WebGLRenderTarget(width, height, {
    stencilBuffer: true,
    depthBuffer: true,
  });
}

/** Multi-pass rendering — render different layers to different targets. */
export interface RenderPass {
  name: string;
  scene: THREE.Scene;
  camera: THREE.Camera;
  target: THREE.WebGLRenderTarget | null;
  clearColor?: THREE.Color;
  clearAlpha?: number;
}

export function executeRenderPasses(
  renderer: THREE.WebGLRenderer,
  passes: RenderPass[]
): void {
  for (const pass of passes) {
    if (pass.clearColor) {
      renderer.setClearColor(pass.clearColor, pass.clearAlpha ?? 1);
    }
    renderer.setRenderTarget(pass.target);
    renderer.clear();
    renderer.render(pass.scene, pass.camera);
  }
  renderer.setRenderTarget(null);
}
