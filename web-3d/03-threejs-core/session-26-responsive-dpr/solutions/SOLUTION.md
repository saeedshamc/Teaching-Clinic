# راه‌حل تمرین‌های جلسهٔ ۲۶

## ۱. Fullscreen

```ts
window.addEventListener("keydown", e => {
  if (e.key === "f") {
    if (!document.fullscreenElement) {
      renderer.domElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
});
```

## ۲. Orientation

```ts
window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  }, 100);
});
```

## ۳. Container resize

```ts
const observer = new ResizeObserver(entries => {
  const { width, height } = entries[0].contentRect;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
});
observer.observe(containerDiv);
```

## ۴. Adaptive shadows

```ts
if (isMobile()) {
  renderer.shadowMap.enabled = false;
}
```

## ۵. Dynamic pixel ratio

```ts
let currentPR = 2;
setInterval(() => {
  if (fps < 30 && currentPR > 1) {
    currentPR -= 0.25;
    renderer.setPixelRatio(currentPR);
  } else if (fps > 55 && currentPR < 2) {
    currentPR += 0.25;
    renderer.setPixelRatio(currentPR);
  }
}, 2000);
```

## ۶. Multi-canvas

```ts
function setupCanvas(container: HTMLElement) {
  const renderer = new THREE.WebGLRenderer();
  const camera = new THREE.PerspectiveCamera();
  new ResizeObserver(() => {
    const { width, height } = container.getBoundingClientRect();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }).observe(container);
  return { renderer, camera };
}
```

## ۷. Context loss

```ts
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  console.warn("WebGL context lost — attempting restore");
});
canvas.addEventListener("webglcontextrestored", () => {
  console.log("WebGL context restored");
  // Re-initialize renderer resources
});
```
