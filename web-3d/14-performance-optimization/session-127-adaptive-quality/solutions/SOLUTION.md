# راه‌حل تمرین‌های جلسهٔ ۱۲۷

## ۱. Tier settings

```ts
getTierSettings('low').pixelRatio === 0.5;
getTierSettings('ultra').pixelRatio === 2.0;
getTierSettings('ultra').postProcessing === true;
```

## ۲. Dynamic resolution

```ts
const dr = new DynamicResolution(0.5, 2.0, 60, 60);
for (let i = 0; i < 100; i++) dr.update(20);
// dr.scale < 1.0 (decreased from 1.0)
```

## ۳. Quality downgrade

```ts
const qm = new QualityManager(60, 120, 10);
for (let i = 0; i < 15; i++) qm.update(25);
// qm.currentTier === 'medium' or 'low'
```

## ۴. Quality upgrade

```ts
const qm = new QualityManager(60, 10, 30);
qm.update(30); // force downgrade
for (let i = 0; i < 15; i++) qm.update(10); // good frames
// qm.currentTier upgraded back
```

## ۵. Oscillation test

```ts
const qm = new QualityManager(60, 120, 30);
// Alternate good/bad — should NOT oscillate due to thresholds
for (let i = 0; i < 100; i++) {
  qm.update(i % 2 === 0 ? 10 : 25);
}
// Tier should be stable (not changing every frame)
```

## ۶. Custom tier

```ts
const customTiers = {
  ...TIERS,
  potato: { pixelRatio: 0.25, shadowMapSize: 256, textureAnisotropy: 1, antialias: false, maxLights: 1, postProcessing: false }
};
```

## ۷. Adaptive LOD

```ts
function lodDistancesForTier(tier: QualityTier) {
  const base = { low: 10, medium: 30, high: 50, ultra: 100 };
  return base[tier]; // lower tier = shorter LOD distance
}
```

## ۸. Thermal throttling

```ts
// navigator.deviceMemory, hardwareConcurrency
// Battery API: navigator.getBattery().then(b => b.level)
// Frame time degradation = thermal throttle indicator
function isThermalThrottled(frameTimes: number[]): boolean {
  const recent = frameTimes.slice(-60);
  const avg = recent.reduce((a,b) => a+b) / recent.length;
  return avg > 20; // sustained >20ms = likely throttled
}
```
