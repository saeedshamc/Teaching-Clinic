# جلسهٔ ۱۳۷ — Web Games (3D)

## اهداف

- Game loop با fixed timestep.
- Input handling (keyboard/mouse/touch).
- Collision detection ساده.
- Scoring و lives.
- High score management.

## پیش‌نیاز

جلسهٔ ۱۳۶ (webxr-vr-ar)

## مدت

۱ ساعت

## تئوری

### Game Loop

```ts
// Fixed timestep برای consistency
let lastTime = 0;
function loop(time: number) {
  const dt = Math.min((time - lastTime) / 1000, 0.1); // cap at 100ms
  lastTime = time;
  game.update(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
```

### Entities

```ts
interface GameEntity {
  position: { x, y, z };
  velocity: { x, y, z };
  size: number; // collision radius
  type: 'player' | 'enemy' | 'pickup' | 'obstacle';
}
```

### Collision Detection

```ts
// Sphere-sphere collision
const dist = distance(player.position, entity.position);
if (dist < player.size + entity.size) {
  // collision!
}
```

### Input

```ts
game.handleInput('ArrowLeft', true); // key down
game.handleInput('ArrowLeft', false); // key up
```

### Scoring

- Pickup → +10 score.
- Enemy collision → -1 life.
- Lives = 0 → game over.

## کد مهم

```ts
const game = new Game();
game.addEntity(player);
game.addEntity(pickup);

// In game loop
game.update(dt);

// Input
game.handleInput('ArrowLeft', true);
```

## اشتباهات رایج

- ❌ Variable timestep → inconsistent physics.
- ❌ No collision bounds → entities leave screen.
- ❌ Score without feedback → boring.
- ❌ No pause → user can't take break.
- ❌ Memory leak → entities never removed.

## Design Notes

- Simple > complex (برای web).
- Juice = particles, screen shake, sounds.
- Mobile = touch controls.
- Performance = instancing برای enemies.
- Accessibility = keyboard + gamepad.

## جمع‌بندی

- Game loop = fixed timestep.
- Entities = position + velocity + size.
- Collision = sphere distance.
- Input = keyboard/touch.
- Scoring = pickups + enemies.

## جلسهٔ بعد

جلسهٔ ۱۳۸ — Maps & Terrain.

## لینک‌ها

- جلسهٔ ۱۳۶ — webxr-vr-ar
- جلسهٔ ۱۳۸ — maps-terrain
- جلسهٔ ۱۳۷ — این جلسه
