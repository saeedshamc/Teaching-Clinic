# راه‌حل تمرین‌های جلسهٔ ۷۴

## ۱. Normal debug

```glsl
varying vec3 vNormal;
gl_FragColor = vec4(vNormal * 0.5 + 0.5, 1.0);
```

## ۲. UV debug

```glsl
varying vec2 vUv;
gl_FragColor = vec4(vUv, 0.0, 1.0);
```

## ۳. Black screen

```ts
// Check console first
// Common causes:
// - Missing precision
// - Wrong varying types
// - Uniform not set
// - gl_FragColor not assigned
```

## ۴. Flickering

```glsl
// Add highp precision
precision highp float;
// Check uniform updates
// Check near/far planes
```

## ۵. Custom debug

```glsl
// Visualize custom varying
varying float vCustom;
gl_FragColor = vec4(vec3(vCustom), 1.0);
```

## ۶. Error checklist

```ts
const checklist = VALIDATION_CHECKLIST;
// Run through all checks programmatically
```

## ۷. Debug tool

```ts
// Create UI with buttons for each visualization
// Toggle between debug modes
const debugModes = ["normal", "uv", "position", "depth"];
```

## ۸. Cross-platform

```ts
// Test on:
// - Chrome/Firefox/Safari
// - Different GPUs (NVIDIA/AMD/Intel)
// - Mobile devices
// - Different drivers
```
