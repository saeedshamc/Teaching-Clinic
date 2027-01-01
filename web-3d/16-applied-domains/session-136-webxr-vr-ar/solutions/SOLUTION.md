# راه‌حل تمرین‌های جلسهٔ ۱۳۶

## ۱. XR support

```ts
isXRSupported() === false; // Node environment
```

## ۲. Fallback mode

```ts
getFallbackMode(false) === 'inline';
getFallbackMode(true) === 'immersive-vr';
```

## ۳. Input parsing

```ts
const sources = [
  { handedness: 'left', targetRayMode: 'tracked-pointer' },
  { handedness: 'right', targetRayMode: 'tracked-pointer' },
];
parseXRInput(sources).left !== undefined;
parseXRInput(sources).right !== undefined;
```

## ۴. Controller buttons

```ts
const gamepad = { buttons: [{pressed:true,value:1}, {pressed:false,value:0}], axes: [0,0,0.5,-0.3] };
const buttons = getControllerButtons(gamepad);
buttons.trigger.pressed === true;
buttons.thumbstick.x === 0.5;
```

## ۵. Session manager

```ts
const mgr = new XRSessionManager();
await mgr.enter('immersive-vr'); // fails in Node → false
mgr.exit();
mgr.isActive === false;
```

## ۶. Mode support

```ts
await isXRModeSupported('immersive-vr') === false; // Node
await isXRModeSupported('immersive-ar') === false;
```

## ۷. VR scene setup

```ts
// Three.js VR setup
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
// Add controller models
const controller1 = renderer.xr.getController(0);
const controller2 = renderer.xr.getController(1);
scene.add(controller1, controller2);
```

## ۸. AR placement

```ts
// Hit test → place object
session.addEventListener('select', async () => {
  const hit = await session.requestHitTest(ray);
  if (hit.results.length > 0) {
    const { position } = hit.results[0].getPose(referenceSpace);
    virtualObject.position.set(position.x, position.y, position.z);
  }
});
```
