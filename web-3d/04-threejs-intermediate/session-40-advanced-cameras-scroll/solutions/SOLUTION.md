# راه‌حل تمرین‌های جلسهٔ ۴۰

## ۱. Camera follow

```ts
const rig = new CameraRig(camera);
rig.setTarget(object.position.x, object.position.y, object.position.z);
rig.setOffset(0, 5, 10);
// In animate: rig.update(delta)
```

## ۲. Scroll camera

```ts
const scrollCam = new ScrollCamera(
  new THREE.Vector3(0, 10, 20),
  new THREE.Vector3(0, 2, 5),
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0, 1, 0)
);
window.addEventListener('scroll', () => {
  scrollCam.setScroll(window.scrollY / maxScroll);
});
```

## ۳. Camera path

```ts
const path = new CameraPath([
  new THREE.Vector3(0, 5, 20),
  new THREE.Vector3(10, 10, 10),
  new THREE.Vector3(0, 15, -10),
  new THREE.Vector3(-10, 5, 10),
], 20);
// In animate: path.update(delta, camera)
```

## ۴. Orbit constraints

```ts
const orbit = new ConstrainedOrbit(camera);
orbit.minRadius = 5;
orbit.maxRadius = 30;
orbit.minPhi = 0.2;
orbit.maxPhi = 1.2;
```

## ۵. Cinematic

```ts
// Combine path + target path + FOV
const cinematic = new CinematicCamera(pathPoints, 30, targetPoints);
// Add FOV changes at specific times
```

## ۶. Camera shake

```ts
const shake = new CameraShake();
function explosion() {
  shake.shake(0.5, 1.0);
}
// In animate: shake.update(delta, camera)
```

## ۷. Dolly zoom

```ts
// Move camera forward while decreasing FOV (or vice versa)
camera.position.z -= 0.1;
camera.fov -= 0.5;
camera.updateProjectionMatrix();
```

## ۸. Multi-camera

```ts
const mainCam = new THREE.PerspectiveCamera();
const minimapCam = new THREE.OrthographicCamera();
// Render main to screen, minimap to corner
```
