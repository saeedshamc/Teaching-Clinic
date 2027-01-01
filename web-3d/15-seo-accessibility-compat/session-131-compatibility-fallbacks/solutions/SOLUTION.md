# راه‌حل تمرین‌های جلسهٔ ۱۳۱

## ۱. Feature detection

```ts
detectFeatures() // در Node → همه false
// { webgl2: false, webgpu: false, webxr: false, ... }
```

## ۲. Fallback level

```ts
determineFallbackLevel(webglOnly) === 'full'; // webgl2 → full
determineFallbackLevel(minimalFeatures) === 'static'; // no webgl → static
```

## ۳. Degradation plan

```ts
getDegradationPlan(webglOnly, true)
// { shadows: false, postProcessing: false, maxPixelRatio: 1, textureQuality: 'medium' }
```

## ۴. Static fallback

```ts
staticFallback('Chair', '/chair.jpg')
// شامل <img>, <p>, لینک به gallery
```

## ۵. Support report

```ts
supportReport(fullFeatures) // همه ✅
supportReport(minimalFeatures) // همه ❌
```

## ۶. Custom degradation

```ts
const custom = { ...getDegradationPlan(webglOnly, false), shadows: false };
```

## ۷. Adaptive fallback

```ts
function adaptiveFallback() {
  const features = detectFeatures();
  const plan = getDegradationPlan(features, isLowPowerMode());
  return { features, plan, level: determineFallbackLevel(features) };
}
```

## ۸. Fallback matrix

```
webgpu + webgl2 → full quality
webgl2 only → reduced quality
webgl1 only → minimal (no PBR)
no webgl → static HTML
no JS → noscript message
```
