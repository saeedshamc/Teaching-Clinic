# راه‌حل تمرین‌های جلسهٔ ۲۵

## ۱. FPS color coding

```ts
el.style.color = fps > 50 ? "#0f0" : fps > 30 ? "#ff0" : "#f44";
```

## ۲. Toggle helpers

```ts
window.addEventListener("keydown", e => {
  if (e.key === "h") {
    scene.traverse(o => {
      if (o.type.includes("Helper")) o.visible = !o.visible;
    });
  }
});
```

## ۳. Object inspector

```ts
function inspect(obj: THREE.Object3D) {
  const panel = document.getElementById("inspector");
  panel.innerHTML = `
    <b>${obj.name || obj.type}</b><br>
    pos: ${obj.position.toArray().map(n=>n.toFixed(2))}<br>
    rot: ${obj.rotation.toArray().map(n=>n.toFixed(2))}<br>
    scale: ${obj.scale.toArray().map(n=>n.toFixed(2))}
  `;
}
```

## ۴. Bounding box

```ts
let boxHelper: THREE.BoxHelper | null = null;
function toggleBox(obj: THREE.Object3D) {
  if (boxHelper) { scene.remove(boxHelper); boxHelper = null; }
  else {
    boxHelper = new THREE.BoxHelper(obj, 0xffff00);
    scene.add(boxHelper);
  }
}
```

## ۵. Draw call breakdown

```ts
const counts = new Map<string, number>();
scene.traverse(o => {
  if (o.isMesh) {
    const key = o.material.type;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
});
```

## ۶. Memory leak detector

```ts
let maxGeometries = 0;
setInterval(() => {
  const g = renderer.info.memory.geometries;
  if (g > maxGeometries) {
    maxGeometries = g;
    console.log(`New max geometries: ${g}`);
  }
}, 5000);
```

## ۷. lil-gui

```ts
import GUI from "lil-gui";
const gui = new GUI({ title: "Scene" });
const folder = gui.addFolder("Camera");
folder.add(camera.position, "x", -10, 10);
folder.add(camera.position, "y", 0, 20);
```
