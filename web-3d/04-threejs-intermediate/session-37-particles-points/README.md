# جلسهٔ ۳۷ — Particles و Points

## اهداف

- `THREE.Points` برای particle systems را بفهمید.
- BufferGeometry با position/color attributes.
- Particle lifetime، velocity، respawn.
- Snow/fire/smoke effects.

## پیش‌نیاز

جلسهٔ ۱۵ (BufferGeometry), جلسهٔ ۳۵ (instancing)

## مدت

۱٫۵ ساعت

## تئوری

### Points vs InstancedMesh

| Feature | Points | InstancedMesh |
|---|---|---|
| Geometry | Point (single vertex) | Full mesh |
| Size | Screen-space pixels | World-space |
| Best for | Thousands of small particles | Larger repeated objects |
| Performance | Very fast | Fast |

### Particle System

```ts
const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
  size: 0.1,
  vertexColors: true,
  transparent: true,
  blending: THREE.AdditiveBlending,
});

const points = new THREE.Points(geometry, material);
```

### Particle Lifecycle

1. **Spawn**: position, velocity, lifetime
2. **Update**: position += velocity * delta, life -= delta
3. **Die**: life <= 0 → respawn or remove
4. **Render**: PointsMaterial with texture

### Additive Blending

برای glow/fire — particles brighten where they overlap.

## کد مهم

```ts
// Per-frame update
function update(delta: number) {
  for (let i = 0; i < count; i++) {
    pos[i*3] += vel[i*3] * delta;
    pos[i*3+1] += vel[i*3+1] * delta;
    pos[i*3+2] += vel[i*3+2] * delta;
    life[i] -= delta;
    if (life[i] <= 0) respawn(i);
  }
  geometry.attributes.position.needsUpdate = true;
}
```

## اشتباهات رایج

- ❌ count زیاد بدون limit → memory/performance.
- ❌ opacity پایین + additive = washed out.
- ❌ فراموش depthWrite: false → sorting issues.
- ❌ texture بدون alpha → square particles.

## Design Notes

- Additive blending برای fire, magic, energy.
- Normal blending برای smoke, dust.
- Size attenuation برای realistic perspective.
- Lifetime برای continuous emission.

## جمع‌بندی

- Points برای thousands of particles — one draw call.
- Additive blending برای glow effects.
- Lifecycle management برای continuous systems.

## جلسهٔ بعد

جلسهٔ ۳۸ — Sprites و 3D Text.

## لینک‌ها

- جلسهٔ ۳۸ — sprites/text
- جلسهٔ ۳۵ — instancing
- جلسهٔ ۱۴ — performance optimization
