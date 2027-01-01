# راه‌حل تمرین‌های جلسهٔ ۱۱۴

## ۱. Model viewer

```html
<model-viewer
  src="/models/chair.glb"
  alt="A chair"
  camera-controls
  auto-rotate
  style="width: 100%; height: 400px;"
></model-viewer>
```

## ۲. A-Frame scene

```html
<a-scene>
  <a-camera position="0 1.6 0"></a-camera>
  <a-light type="ambient" intensity="0.5"></a-light>
  <a-light type="directional" position="5 10 5"></a-light>
  <a-plane rotation="-90 0 0" width="20" height="20" color="#333"></a-plane>
  <a-box position="0 1 0" color="#4a90e2"></a-box>
  <a-sphere position="2 1 0" radius="0.5" color="#e24a4a"></a-sphere>
  <a-sky color="#87CEEB"></a-sky>
</a-scene>
```

## ۳. Variants

```html
<model-viewer src="/product.glb" camera-controls>
  <button slot="variant-swatch" data-variant-name="red">Red</button>
  <button slot="variant-swatch" data-variant-name="blue">Blue</button>
  <button slot="variant-swatch" data-variant-name="green">Green</button>
</model-viewer>
```

## ۴. A-Frame component

```js
AFRAME.registerComponent('spin', {
  tick: function(time, delta) {
    this.el.object3D.rotation.y += delta / 1000;
  }
});
// <a-box spin></a-box>
```

## ۵. AR try-on

```html
<model-viewer
  src="/shoes.glb"
  ar
  ar-modes="webxr scene-viewer quick-look"
  camera-controls
></model-viewer>
```

## ۶. Events

```js
const mv = document.querySelector('model-viewer');
mv.addEventListener('load', () => console.log('loaded'));
mv.addEventListener('camera-change', (e) => console.log(e.detail.position));
mv.addEventListener('click', () => console.log('clicked'));
```

## ۷. Spline export

```ts
// Spline exports React component or vanilla JS
// Import into Three.js project:
import Scene from './spline-scene';
// Scene is a React component or canvas element
```

## ۸. Hybrid

```html
<!-- Product viewer -->
<model-viewer src="/product.glb" camera-controls></model-viewer>

<!-- Custom scene -->
<canvas id="custom-scene"></canvas>
<script type="module">
  import * as THREE from 'three';
  // custom Three.js scene
</script>
```
