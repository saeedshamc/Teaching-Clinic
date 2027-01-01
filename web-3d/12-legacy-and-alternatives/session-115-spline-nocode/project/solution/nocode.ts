// Spline & no-code 3D tools — features, export options, integration patterns.

// --- Spline overview ---

export const SPLINE_FEATURES = {
  name: 'Spline',
  type: 'no-code visual editor',
  url: 'https://spline.design',
  targetAudience: 'Designers, product teams, marketers',
  output: ['React component', 'Vanilla JS', 'iframe embed'],
  pricing: 'Free tier + paid plans',
};

// --- Spline export formats ---

export const SPLINE_EXPORTS = [
  {
    format: 'React Component',
    description: 'Drop-in React component with props for interactivity',
    useCase: 'Next.js/React projects',
    code: `import Scene from './spline-scene';

export default function Page() {
  return <Scene />;
}`,
  },
  {
    format: 'Vanilla JS',
    description: 'Plain JS bundle, no framework needed',
    useCase: 'Static sites, vanilla projects',
    code: `import { Application } from '@splinetool/runtime';
const canvas = document.getElementById('canvas');
const app = new Application(canvas);
await app.load('scene.splinecode');
`,
  },
  {
    format: 'iframe',
    description: 'Hosted embed, zero code',
    useCase: 'Quick embeds, CMS',
    code: `<iframe src="https://my-spline.spline.design" width="100%" height="500"></iframe>`,
  },
];

// --- Spline vs code ---

export interface SplineComparison {
  aspect: string;
  spline: string;
  code: string;
}

export const SPLINE_VS_CODE: SplineComparison[] = [
  { aspect: 'Learning curve', spline: 'Low (visual)', code: 'High (programming)' },
  { aspect: 'Iteration speed', spline: 'Fast (drag-drop)', code: 'Slow (code changes)' },
  { aspect: 'Customization', spline: 'Limited (templates)', code: 'Unlimited' },
  { aspect: 'Performance', spline: 'Good (optimized)', code: 'Best (manual tuning)' },
  { aspect: 'Collaboration', spline: 'Easy (cloud-based)', code: 'Git-based' },
  { aspect: 'Version control', spline: 'Built-in', code: 'Git' },
  { aspect: 'Cost', spline: 'Subscription', code: 'Free (open source)' },
  { aspect: 'Best for', spline: 'Designers, prototypes', code: 'Developers, production' },
];

// --- When to use Spline ---

export interface SplineUseCase {
  scenario: string;
  useSpline: boolean;
  reason: string;
  alternative?: string;
}

export const SPLINE_USE_CASES: SplineUseCase[] = [
  { scenario: 'Marketing landing page with 3D hero', useSpline: true, reason: 'Quick iteration, designer-friendly' },
  { scenario: 'Product demo for stakeholders', useSpline: true, reason: 'No code needed, fast prototyping' },
  { scenario: 'Complex game mechanics', useSpline: false, reason: 'Need full code control', alternative: 'Three.js + game engine' },
  { scenario: 'Custom shaders / TSL', useSpline: false, reason: 'Spline has limited shader control', alternative: 'Three.js + TSL' },
  { scenario: 'Real-time data visualization', useSpline: false, reason: 'Need programmatic data binding', alternative: 'Three.js + custom' },
  { scenario: 'Team without 3D developers', useSpline: true, reason: 'Visual editor, no code' },
  { scenario: 'Production e-commerce site', useSpline: false, reason: 'Need performance control, SEO', alternative: 'Three.js + model-viewer' },
  { scenario: 'Quick client presentation', useSpline: true, reason: 'Fast, impressive, no setup' },
];

// --- Spline React integration ---

export const SPLINE_REACT_INTEGRATION = `
// 1. Export from Spline as React component
// 2. Install runtime
// npm install @splinetool/runtime

import Scene from './spline-scene';

export default function LandingPage() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Scene />
    </div>
  );
}

// With props (if scene has events)
<Scene
  onPointerDown={(e) => console.log('clicked', e)}
  onLoad={() => console.log('loaded')}
/>
`;

// --- Other no-code tools ---

export const OTHER_NOCODE_TOOLS = [
  {
    name: 'Spline',
    type: '3D design tool',
    output: 'React/JS/iframe',
    bestFor: 'Interactive 3D scenes, product demos',
  },
  {
    name: 'Three.js Editor',
    type: 'Online editor',
    output: 'JSON scene → code',
    bestFor: 'Learning, prototyping',
  },
  {
    name: 'glTF Viewer',
    type: 'Model viewer',
    output: 'Web viewer',
    bestFor: 'Inspecting 3D models',
  },
  {
    name: 'Babylon.js Playground',
    type: 'Online IDE',
    output: 'Code + preview',
    bestFor: 'Learning Babylon.js',
  },
  {
    name: 'model-viewer',
    type: 'Web component',
    output: 'HTML embed',
    bestFor: 'Product viewers, AR',
  },
];

// --- Decision framework ---

export function shouldUseSpline(scenario: string): { use: boolean; reason: string; alternative?: string } {
  const s = scenario.toLowerCase();
  
  if (s.includes('game') || s.includes('custom shader') || s.includes('real-time data')) {
    return { use: false, reason: 'Requires code-level control', alternative: 'Three.js' };
  }
  if (s.includes('prototype') || s.includes('demo') || s.includes('marketing') || s.includes('landing')) {
    return { use: true, reason: 'Fast iteration, designer-friendly' };
  }
  if (s.includes('production') || s.includes('e-commerce')) {
    return { use: false, reason: 'Need performance control', alternative: 'Three.js + model-viewer' };
  }
  return { use: false, reason: 'Unclear requirements' };
}
