# راه‌حل تمرین‌های جلسهٔ ۹۶

## ۱. Basic spring

```ts
class Spring {
  value = 0; velocity = 0; target = 0;
  stiffness = 100; damping = 20; mass = 1;

  set(target: number) { this.target = target; }

  update(dt: number) {
    const displacement = this.value - this.target;
    const force = -this.stiffness * displacement - this.damping * this.velocity;
    this.velocity += (force / this.mass) * dt;
    this.value += this.velocity * dt;
    return this.value;
  }
}
```

## ۲. Presets

```ts
const PRESETS = {
  snappy: { stiffness: 400, damping: 30, mass: 1 },
  smooth: { stiffness: 100, damping: 20, mass: 1 },
  bouncy: { stiffness: 200, damping: 10, mass: 1 },
};
```

## ۳. Vector spring

```ts
class VectorSpring {
  springs = [new Spring(), new Spring(), new Spring()];
  set(target: number[]) { this.springs.forEach((s, i) => s.set(target[i])); }
  update(dt: number) { return this.springs.map((s) => s.update(dt)); }
}
```

## ۴. Drag spring

```ts
class DragSpring {
  private spring = new VectorSpring();
  setTarget(x: number, y: number, z: number) {
    this.spring.set([x, y, z]);
  }
  update(dt: number) { return this.spring.update(dt); }
}
```

## ۵. Impulse

```ts
function applyImpulse(spring: SpringState, impulse: number) {
  spring.velocity += impulse;
}
```

## ۶. Damping ratio

```ts
function dampingRatio(k: number, c: number, m: number) {
  return c / (2 * Math.sqrt(k * m));
}
// <1 underdamped, =1 critical, >1 overdamped
```

## ۷. Spring chain

```ts
class SpringChain {
  springs = Array.from({ length: 5 }, () => new Spring());
  update(dt: number) {
    // Each spring follows the previous
    for (let i = 0; i < this.springs.length; i++) {
      const target = i === 0 ? input : this.springs[i - 1].value;
      this.springs[i].set(target);
      this.springs[i].update(dt);
    }
  }
}
```

## ۸. Performance

```ts
// Use fixed timestep
// Clamp dt to prevent explosion
// Skip update when settled
// Use requestAnimationFrame
```
