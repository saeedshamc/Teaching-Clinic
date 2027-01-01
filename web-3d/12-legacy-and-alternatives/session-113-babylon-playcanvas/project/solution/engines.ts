// Babylon.js & PlayCanvas — comparison and minimal examples.

export interface EngineComparison {
  feature: string;
  three: string;
  babylon: string;
  playcanvas: string;
}

export const ENGINE_COMPARISON: EngineComparison[] = [
  { feature: 'Bundle size', three: '~600KB', babylon: '~1.5MB', playcanvas: '~800KB' },
  { feature: 'Learning curve', three: 'Low', babylon: 'Medium', playcanvas: 'Medium' },
  { feature: 'WebGPU', three: '✅ Stable', babylon: '✅ Stable', playcanvas: '🔄 Beta' },
  { feature: 'TSL/node shaders', three: '✅ TSL', babylon: '✅ NME', playcanvas: '❌ GLSL only' },
  { feature: 'Physics', three: 'External (Rapier)', babylon: '✅ Built-in (Havok)', playcanvas: 'External (Ammo)' },
  { feature: 'Editor', three: '❌ None', babylon: '✅ Playground', playcanvas: '✅ Editor' },
  { feature: 'Game engine', three: '❌ Library', babylon: '✅ Engine', playcanvas: '✅ Engine' },
  { feature: 'XR support', three: '✅ WebXR', babylon: '✅ WebXR', playcanvas: '✅ WebXR' },
  { feature: 'React integration', three: '✅ R3F', babylon: '⚠️ Community', playcanvas: '⚠️ Community' },
  { feature: 'Community', three: 'Largest', babylon: 'Large', playcanvas: 'Medium' },
  { feature: 'Best for', three: 'Web 3D sites', babylon: 'Games, enterprise', playcanvas: 'Games, mobile' },
];

// --- Babylon.js minimal example ---

export const BABYLON_MINIMAL = `
import { Engine, Scene, ArcRotateCamera, HemisphericLight, MeshBuilder, StandardMaterial } from '@babylonjs/core';

const canvas = document.getElementById('renderCanvas');
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

const camera = new ArcRotateCamera('camera', -Math.PI/2, Math.PI/2.5, 10, Vector3.Zero(), scene);
camera.attachControl(canvas, true);

const light = new HemisphericLight('light', Vector3.Up(), scene);
const box = MeshBuilder.CreateBox('box', { size: 2 }, scene);
const mat = new StandardMaterial('mat', scene);
mat.diffuseColor = new Color3(0.2, 0.6, 1.0);
box.material = mat;

engine.runRenderLoop(() => scene.render());
window.addEventListener('resize', () => engine.resize());
`;

// --- PlayCanvas minimal example ---

export const PLAYCANVAS_MINIMAL = `
import { AppBase, AppOptions } from '@playcanvas/react';
// Or vanilla:
import { AppBase } from 'playcanvas';

const canvas = document.getElementById('app');
const app = new AppBase(canvas);
app.setCanvasFillMode(AppBase.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(AppBase.RESOLUTION_AUTO);

app.start();

// Create entity with box
const entity = new pc.Entity('box');
entity.addComponent('render', { type: 'box' });
app.root.addChild(entity);
`;

// --- When to choose which ---

export interface EngineRecommendation {
  scenario: string;
  recommended: 'three' | 'babylon' | 'playcanvas' | 'aframe' | 'spline';
  reason: string;
}

export const RECOMMENDATIONS: EngineRecommendation[] = [
  { scenario: 'Marketing site with 3D product viewer', recommended: 'three', reason: 'Lightweight, huge ecosystem, R3F for React' },
  { scenario: 'Complex 3D game', recommended: 'babylon', reason: 'Built-in physics, editor, game engine features' },
  { scenario: 'Mobile-first 3D game', recommended: 'playcanvas', reason: 'Optimized for mobile, smaller bundle' },
  { scenario: 'Quick VR/AR prototype', recommended: 'aframe', reason: 'HTML-based, fast to prototype' },
  { scenario: 'No-code 3D website', recommended: 'spline', reason: 'Visual editor, React export' },
  { scenario: 'Data visualization dashboard', recommended: 'three', reason: 'Best 3D charting ecosystem' },
  { scenario: 'Enterprise CAD viewer', recommended: 'babylon', reason: 'Enterprise features, support' },
  { scenario: 'E-commerce product configurator', recommended: 'three', reason: 'glTF variants, R3F integration' },
];

// --- Feature detection for engine capabilities ---

export function compareFeature(feature: string): EngineComparison | undefined {
  return ENGINE_COMPARISON.find(f => f.feature === feature);
}

export function getRecommendation(scenario: string): EngineRecommendation | undefined {
  return RECOMMENDATIONS.find(r => r.scenario.toLowerCase().includes(scenario.toLowerCase()));
}

// --- Migration paths ---

export const MIGRATION_PATHS = {
  threeToBabylon: [
    'Replace Scene/Camera/Renderer setup',
    'Convert geometries (similar API)',
    'Rewrite materials (PBR similar)',
    'Update animation loop',
    'Port post-processing (different API)',
  ],
  threeToPlayCanvas: [
    'Entity-component system (very different)',
    'Script components instead of classes',
    'Asset loading via pc.assets',
    'Events system instead of callbacks',
  ],
  babylonToThree: [
    'Scene/Camera/Renderer similar',
    'Materials need conversion',
    'Animation mixer similar',
    'Post-processing rewrite',
  ],
};
