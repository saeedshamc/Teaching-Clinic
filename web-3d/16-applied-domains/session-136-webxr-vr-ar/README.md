# جلسهٔ ۱۳۶ — WebXR (VR & AR)

## اهداف

- WebXR API fundamentals.
- VR session lifecycle.
- AR hit testing.
- Controller input handling.
- Fallback برای non-XR devices.

## پیش‌نیاز

جلسهٔ ۱۳۵ (arch-realestate-viewer)

## مدت

۱ ساعت

## تئوری

### WebXR Modes

| Mode | Device | Experience |
|---|---|---|
| `inline` | هر مرورگر | 3D در صفحه (نه immersive) |
| `immersive-vr` | VR headset | Full VR |
| `immersive-ar` | AR device | Real world + digital overlay |

### Session Lifecycle

```ts
// Check support
const supported = await navigator.xr.isSessionSupported('immersive-vr');

// Request session
const session = await navigator.xr.requestSession('immersive-vr', {
  optionalFeatures: ['local-floor', 'hand-tracking']
});

// Session events
session.addEventListener('end', () => { /* exited VR */ });
```

### Controller Input

```ts
// Parse input sources
const { left, right, gaze } = parseXRInput(session.inputSources);

// Gamepad buttons
const buttons = getControllerButtons(right.gamepad);
// buttons.trigger.pressed → shoot/select
// buttons.thumbstick → movement
```

### AR Hit Testing

```ts
// Raycast از controller → real world surface
const hit = await session.requestHitTest(ray);
// → position where to place virtual object
```

### Three.js Integration

```ts
// renderer.xr.enabled = true
// renderer.xr.setReferenceSpaceType('local-floor')
// renderer.xr.setSession(session)
```

## کد مهم

```ts
// Check and request
if (await isXRModeSupported('immersive-vr')) {
  const session = await requestXRSession('immersive-vr');
  // → enter VR
}

// Parse controllers
const input = parseXRInput(sources);
const buttons = getControllerButtons(input.right.gamepad);
```

## اشتباهات رایج

- ❌ Assume XR always available → check first.
- ❌ No fallback → broken on mobile.
- ❌ Ignore controller types → different mappings.
- ❌ No hit test → AR objects float.
- ❌ Session not ended → stuck in VR.

## Design Notes

- XR = progressive enhancement.
- Fallback = inline 3D always works.
- Controllers = primary input.
- Hand tracking = future.
- Performance = critical in VR (90fps min).

## جمع‌بندی

- WebXR = VR + AR in browser.
- Session = enter/exit lifecycle.
- Controllers = input source.
- Hit test = AR placement.
- Fallback = inline mode.

## جلسهٔ بعد

جلسهٔ ۱۳۷ — Web Games.

## لینک‌ها

- جلسهٔ ۱۳۵ — arch-realestate-viewer
- جلسهٔ ۱۳۷ — web-games
- جلسهٔ ۱۳۶ — این جلسه
