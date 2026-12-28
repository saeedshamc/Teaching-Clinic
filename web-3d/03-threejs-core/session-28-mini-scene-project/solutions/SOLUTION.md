# راه‌حل تمرین‌های جلسهٔ ۲۸

## ۱. Different geometry

```ts
// Möbius strip
const geo = new THREE.BufferGeometry();
// Parametric: u ∈ [0,2π], v ∈ [-w,w]
// x = (R + v*cos(u/2)) * cos(u)
// y = (R + v*cos(u/2)) * sin(u)
// z = v*sin(u/2)
```

## ۲. More particles

```ts
const particleCount = 1000; // just change the constant
// Check renderer.info.render.calls and fps
```

## ۳. Color theme

```ts
const themes = {
  warm: { key: 0xffaa44, rim: 0xff4444, core: 0xff6600 },
  cool: { key: 0x4488ff, rim: 0x8844ff, core: 0x0066ff },
  mono: { key: 0xffffff, rim: 0x888888, core: 0xcccccc },
};
```

## ۴. Animation presets

```ts
let mode = "rotate";
window.addEventListener("keydown", e => {
  if (e.key === "1") mode = "rotate";
  if (e.key === "2") mode = "pulse";
  if (e.key === "3") mode = "wave";
});

if (mode === "pulse") {
  const s = 1 + Math.sin(t * 2) * 0.2;
  core.scale.setScalar(s);
}
```

## ۵. Post-processing

```ts
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.5, 0.4, 0.85));
// Use composer.render() instead of renderer.render()
```

## ۶. Environment map

```ts
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment()).texture;
```

## ۷. Scroll-driven

```ts
window.addEventListener("scroll", () => {
  const scroll = window.scrollY / (document.body.scrollHeight - innerHeight);
  camera.position.lerpVectors(startPos, endPos, scroll);
  camera.lookAt(target);
});
```

## ۸. WebXR

```ts
renderer.xr.enabled = true;
document.body.appendChild(VRButton.createButton(renderer));
// In animate: renderer.setAnimationLoop(animate)
```
