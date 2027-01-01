# راه‌حل تمرین‌های جلسهٔ ۱۰۸

## ۱. TSL eval

```ts
const g = tsl.add(tsl.mul(f32(2), f32(3)), tsl.sin(f32(0)));
expect(evalNode(g)).toBe(6);
```

## ۲. Compute dispatch

```ts
const buf = { data: new Float32Array(200), stride: 2 }; // 100 elements
let count = 0;
dispatchCompute(buf, [64, 1, 1], () => count++);
expect(count).toBe(100);
```

## ۳. Fresnel

```ts
const N = v3n(0, 0, 1); // normal facing camera
const V = v3n(0, 0, 1); // view dir
const dotNV = tsl.dot(N, V); // 1
const f = tsl.pow(tsl.sub(f32(1), dotNV), f32(3)); // 0
// fresnel = 0 → no glow at center
```

## ۴. Wave

```ts
const wave = tsl.sin(tsl.add(
  tsl.mul(uvNode(), f32(10)),
  timeNode()
));
// uvNode returns [u,v] — need to extract x. Simplified:
// Use position.x instead of uv.x
```

## ۵. Particle sim

```ts
const data = new Float32Array(1000 * 7);
for (let i = 0; i < 1000; i++) {
  data[i*7] = Math.random() * 10;
  data[i*7+1] = Math.random() * 10;
  data[i*7+4] = (Math.random() - 0.5) * 5;
}
simulateParticles(data, 1000, 0.016, 9.8, 0, 0.5);
// Check no NaN
for (let i = 0; i < data.length; i++) {
  expect(Number.isFinite(data[i])).toBe(true);
}
```

## ۶. Custom node

```ts
// In evalNode switch:
case 'myCustom': return evalNode(n.inputs[0], ctx) * 2;
```

## ۷. TSL optimizer

```ts
function collectUsed(n: TSLNode, used = new Set<TSLNode>()): Set<TSLNode> {
  if (used.has(n)) return used;
  used.add(n);
  n.inputs.forEach(i => collectUsed(i, used));
  return used;
}
// Traverse from output, mark reachable nodes
```

## ۸. WGSL generator

```ts
function toWGSL(n: TSLNode): string {
  switch (n.type) {
    case 'float': return `${n.value}f`;
    case 'add': return `(${toWGSL(n.inputs[0])} + ${toWGSL(n.inputs[1])})`;
    case 'mul': return `(${toWGSL(n.inputs[0])} * ${toWGSL(n.inputs[1])})`;
    case 'sin': return `sin(${toWGSL(n.inputs[0])})`;
    // ... etc
  }
}
```
