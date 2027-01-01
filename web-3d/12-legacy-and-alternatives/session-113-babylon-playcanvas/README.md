# جلسهٔ ۱۱۳ — Babylon.js & PlayCanvas

## اهداف

- مقایسهٔ Three.js، Babylon.js، PlayCanvas.
- مثال‌های minimal برای هر کدام.
- چه زمانی کدام را انتخاب کنیم.
- Migration paths بین engineها.

## پیش‌نیاز

جلسهٔ ۱۱۰ (stable-vs-experimental)، جلسهٔ ۱۱۲ (migration)

## مدت

۱ ساعت

## تئوری

### Three.js vs Babylon.js vs PlayCanvas

| Feature | Three.js | Babylon.js | PlayCanvas |
|---|---|---|---|
| Bundle | ~600KB | ~1.5MB | ~800KB |
| Learning curve | Low | Medium | Medium |
| WebGPU | ✅ Stable | ✅ Stable | 🔄 Beta |
| Node shaders | ✅ TSL | ✅ NME | ❌ GLSL only |
| Physics | External | ✅ Havok built-in | External (Ammo) |
| Editor | ❌ | ✅ Playground | ✅ Editor |
| Game engine | ❌ Library | ✅ Engine | ✅ Engine |
| React | ✅ R3F | ⚠️ Community | ⚠️ Community |
| Best for | Web 3D sites | Games, enterprise | Mobile games |

### Babylon.js

- **Engine کامل**: نه فقط renderer — physics, audio, GUI, XR.
- **Playground**: online editor برای rapid prototyping.
- **NME**: Node Material Editor (مثل TSL ولی visual).
- **Havok physics**: built-in، industrial-grade.

```ts
import { Engine, Scene, ArcRotateCamera, HemisphericLight, MeshBuilder } from '@babylonjs/core';

const engine = new Engine(canvas);
const scene = new Scene(engine);
const camera = new ArcRotateCamera('cam', -Math.PI/2, Math.PI/2.5, 10, Vector3.Zero(), scene);
camera.attachControl(canvas);
scene.createDefaultEnvironment();
engine.runRenderLoop(() => scene.render());
```

### PlayCanvas

- **Entity-Component System**: متفاوت از Three.js — entities با components.
- **Editor**: visual editor قوی.
- **Mobile-first**: bundle کوچک‌تر، optimization برای mobile.
- **React wrapper**: `@playcanvas/react` برای integration.

```ts
import { AppBase } from 'playcanvas';

const app = new AppBase(canvas);
app.start();

const box = new pc.Entity('box');
box.addComponent('render', { type: 'box' });
app.root.addChild(box);
```

### چه زمانی کدام؟

| Scenario | Choice | Why |
|---|---|---|
| Marketing site, product viewer | Three.js | Light, R3F, glTF |
| Complex game | Babylon.js | Physics, editor, engine |
| Mobile game | PlayCanvas | Optimized, small bundle |
| Quick VR prototype | A-Frame | HTML-based |
| No-code website | Spline | Visual editor |
| Data viz | Three.js | Best ecosystem |
| Enterprise CAD | Babylon.js | Support, features |
| E-commerce | Three.js | glTF variants |

## کد مهم

```ts
// Engine selection logic
function chooseEngine(scenario: string): Engine {
  if (scenario.includes('game') && scenario.includes('mobile')) return 'playcanvas';
  if (scenario.includes('game')) return 'babylon';
  if (scenario.includes('product') || scenario.includes('marketing')) return 'three';
  return 'three'; // default
}
```

## اشتباهات رایج

- ❌ انتخاب engine فقط بر اساس popularity → context matters.
- ❌ فرض همه engineها شبیه Three.js → API very different.
- ❌ نادیده گرفتن bundle size → mobile users suffer.
- ❌ فراموش کردن editor → Babylon/PlayCanvas visual tools.
- ❌ migration بدون plan →Entity-Component vs class-based.

## Design Notes

- Three.js = library برای web 3D.
- Babylon = game engine کامل.
- PlayCanvas = mobile-optimized engine.
- A-Frame = HTML/WebComponents approach.
- Spline = no-code visual editor.

## جمع‌بندی

- Three.js = best for web 3D sites.
- Babylon = best for complex games.
- PlayCanvas = best for mobile games.
- Migration = possible but non-trivial.
- Choose based on project needs، نه hype.

## جلسهٔ بعد

جلسهٔ ۱۱۴ — A-Frame & model-viewer.

## لینک‌ها

- جلسهٔ ۱۱۳ — این جلسه
- جلسهٔ ۱۱۲ — three-legacy-migration
- جلسهٔ ۱۱۰ — stable-vs-experimental
