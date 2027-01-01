# جلسهٔ ۱۴۹ — Capstone: WebXR Game Experience

## اهداف

- Complete WebXR game architecture.
- Session management (idle → running → paused → ended).
- Controller input handling.
- Entity updates با physics.
- Collision detection.
- Scoring system.
- Game over conditions.

## پیش‌نیاز

جلسهٔ ۱۴۸ (capstone-data-viz-dashboard)

## مدت

۲ ساعت

## تئوری

### XR Session Lifecycle

```
idle → starting → running ⇄ paused → ended
```

### Game Loop در XR

```ts
// XR session provides its own RAF
session.requestAnimationFrame((time, frame) => {
  // Update controllers
  // Update entities
  // Check collisions
  // Update score
  // Render
});
```

### Controller Input

```ts
// Thumbstick axes[2,3] → movement
// Trigger button → shoot
// Grip button → grab
```

### Entity System

```ts
type XRGameEntity = {
  type: 'player' | 'enemy' | 'pickup' | 'projectile';
  position, rotation, velocity;
  health, score, active;
};
```

### Collision Detection

```ts
// Simple distance check
dist < collisionRadius → collision
```

## کد مهم

```ts
// Update loop
const entities = updateGameEntities(entities, dt);
const { collisions, updated } = checkCollisions(entities);
score = updateScore(score, { type: 'kill', value: 100 });
```

## اشتباهات رایج

- ❌ No session state machine → stuck states.
- ❌ No collision optimization → O(n²) slow.
- ❌ No entity cleanup → memory leak.
- ❌ No pause handling → game runs in background.
- ❌ No fallback → fails on non-XR devices.

## Design Notes

- XR = immersive, first-person.
- Controllers = natural input.
- Physics = simple but responsive.
- Score = instant feedback.
- Accessibility = seated/standing options.

## جمع‌بندی

- Session = state machine.
- Controllers = input → movement/actions.
- Entities = game objects با physics.
- Collisions = distance-based.
- Score = kills, deaths, pickups.
- Game over = conditions checked.

## جلسهٔ بعد

جلسهٔ ۱۵۰ — Capstone: Flagship Production Site.

## لینک‌ها

- جلسهٔ ۱۴۸ — capstone-data-viz-dashboard
- جلسهٔ ۱۵۰ — capstone-flagship-site
- جلسهٔ ۱۴۹ — این جلسه
