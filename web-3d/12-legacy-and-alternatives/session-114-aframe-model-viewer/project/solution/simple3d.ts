// A-Frame & <model-viewer> — HTML-based 3D for quick embeds and VR.

// --- A-Frame: HTML declarative 3D ---

export const AFRAME_SCENE = `
<a-scene>
  <!-- Camera -->
  <a-camera position="0 1.6 0" look-controls wasd-controls></a-camera>

  <!-- Lighting -->
  <a-light type="ambient" color="#ffffff" intensity="0.5"></a-light>
  <a-light type="directional" position="5 10 5" intensity="1"></a-light>

  <!-- Ground -->
  <a-plane position="0 0 0" rotation="-90 0 0" width="20" height="20" color="#333333"></a-plane>

  <!-- Box -->
  <a-box position="0 1 0" rotation="0 45 0" width="1" height="1" depth="1" color="#4a90e2"></a-box>

  <!-- Sphere -->
  <a-sphere position="2 1 0" radius="0.5" color="#e24a4a"></a-sphere>

  <!-- Model (glTF) -->
  <a-entity gltf-model="url(/models/robot.glb)" position="-2 0 0" scale="0.5 0.5 0.5"></a-entity>

  <!-- Sky -->
  <a-sky color="#87CEEB"></a-sky>
</a-scene>
`;

// --- A-Frame component example ---

export const AFRAME_COMPONENT = `
AFRAME.registerComponent('spin', {
  schema: { speed: { type: 'number', default: 60 } },
  tick: function(time, delta) {
    const rotation = this.el.getAttribute('rotation');
    this.el.setAttribute('rotation', {
      x: rotation.x,
      y: rotation.y + this.data.speed * delta / 1000,
      z: rotation.z
    });
  }
});

// Usage: <a-box spin="speed: 90"></a-box>
`;

// --- <model-viewer>: Google web component ---

export const MODEL_VIEWER = `
<model-viewer
  src="/models/chair.glb"
  alt="A 3D model of a chair"
  camera-controls
  auto-rotate
  shadow-intensity="1"
  environment-image="neutral"
  style="width: 100%; height: 500px;"
></model-viewer>
`;

// --- <model-viewer> with variants ---

export const MODEL_VIEWER_VARIANTS = `
<model-viewer
  src="/models/product.glb"
  alt="Product configurator"
  camera-controls
  auto-rotate
  variant-name="red"
>
  <button slot="variant-swatch" data-variant-name="red">Red</button>
  <button slot="variant-swatch" data-variant-name="blue">Blue</button>
  <button slot="variant-swatch" data-variant-name="green">Green</button>
</model-viewer>
`;

// --- Comparison ---

export interface Simple3DTool {
  name: string;
  approach: 'declarative-html' | 'web-component' | 'framework' | 'imperative';
  bundleSize: string;
  learningCurve: 'low' | 'medium' | 'high';
  webxr: boolean;
  customShaders: boolean;
  bestFor: string[];
  limitations: string[];
}

export const SIMPLE_3D_TOOLS: Simple3DTool[] = [
  {
    name: 'A-Frame',
    approach: 'declarative-html',
    bundleSize: '~500KB',
    learningCurve: 'low',
    webxr: true,
    customShaders: false,
    bestFor: ['VR/AR prototypes', 'HTML developers', 'Quick scenes'],
    limitations: ['Limited customization', 'Performance ceiling', 'No TSL/WebGPU'],
  },
  {
    name: '<model-viewer>',
    approach: 'web-component',
    bundleSize: '~200KB',
    learningCurve: 'low',
    webxr: true,
    customShaders: false,
    bestFor: ['Product viewers', 'E-commerce', 'AR try-on'],
    limitations: ['Single model focus', 'Limited scene graph', 'No custom shaders'],
  },
  {
    name: 'Spline',
    approach: 'no-code',
    bundleSize: 'N/A (hosted)',
    learningCurve: 'low',
    webxr: false,
    customShaders: false,
    bestFor: ['Designers', 'Prototypes', 'Marketing pages'],
    limitations: ['Vendor lock-in', 'Limited control', 'Export constraints'],
  },
  {
    name: 'Three.js',
    approach: 'imperative',
    bundleSize: '~600KB',
    learningCurve: 'medium',
    webxr: true,
    customShaders: true,
    bestFor: ['Custom 3D experiences', 'Performance-critical', 'Full control'],
    limitations: ['More code', 'Steeper learning curve'],
  },
];

// --- When to use which ---

export interface UseCase {
  scenario: string;
  tool: 'aframe' | 'model-viewer' | 'spline' | 'three';
  reason: string;
}

export const USE_CASES: UseCase[] = [
  { scenario: 'E-commerce product page with 3D model', tool: 'model-viewer', reason: 'Drop-in web component, AR support, variants' },
  { scenario: 'Quick VR prototype for client demo', tool: 'aframe', reason: 'HTML-based, fast iteration, WebXR built-in' },
  { scenario: 'Design team wants 3D without code', tool: 'spline', reason: 'Visual editor, React export' },
  { scenario: 'Custom interactive 3D experience', tool: 'three', reason: 'Full control, performance, shaders' },
  { scenario: 'Embed 3D model in blog post', tool: 'model-viewer', reason: 'Single tag, no build step' },
  { scenario: 'Educational VR lesson', tool: 'aframe', reason: 'Easy scene composition, WebXR' },
  { scenario: 'Product configurator with variants', tool: 'model-viewer', reason: 'Built-in variant support' },
];

// --- <model-viewer> events ---

export const MODEL_VIEWER_EVENTS = [
  'load',           // model loaded
  'error',          // loading failed
  'camera-change',  // user moved camera
  'click',          // user clicked model
  'contextmenu',    // right-click
  'pointerdown',    // pointer down on model
  'pointerup',      // pointer up
];

// --- A-Frame vs model-viewer ---

export const AFRAME_VS_MODELVIEWER = {
  complexity: { aframe: 'medium', modelViewer: 'low' },
  flexibility: { aframe: 'high', modelViewer: 'low' },
  bundleSize: { aframe: '~500KB', modelViewer: '~200KB' },
  webxr: { aframe: 'full-scene', modelViewer: 'single-model' },
  customLogic: { aframe: 'components', modelViewer: 'events-only' },
  bestFor: {
    aframe: 'Multi-object scenes, VR experiences',
    modelViewer: 'Single product/model embeds',
  },
};
