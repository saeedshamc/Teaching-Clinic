# راه‌حل تمرین‌های جلسهٔ ۱۴۲

## ۱. Domain matrix

```ts
Object.keys(DOMAIN_MATRIX).length === 10;
```

## ۲. Recommendation

```ts
const req = {
  needsInteractivity: true, needsRealTime: false, needsXR: true,
  needsPhysics: false, needsAudio: false, targetAudience: 'consumer',
  performanceCritical: false,
};
recommendDomain(req)[0] === 'webxr';
```

## ۳. Feasibility check

```ts
const req = { needsXR: true, needsInteractivity: false, ... };
feasibilityCheck(req).warnings.length > 0;
```

## ۴. Checklists

```ts
PERFORMANCE_CHECKLIST.length >= 10;
A11Y_CHECKLIST.length >= 8;
```

## ۵. Custom domain

```ts
const customDomain = {
  domain: 'medical-viz',
  complexity: 'high',
  frameworks: ['Three.js', 'VTK.js'],
  keyChallenges: ['accuracy', 'regulatory'],
  performanceTips: ['LOD', 'instancing'],
};
```

## ۶. Recommendation scoring

```ts
// XR requirements → webxr first
// Education audience → education high
// Performance critical → low complexity domains
```

## ۷. Full project plan

```ts
function planProject(requirements: DomainRequirements) {
  const domains = recommendDomain(requirements);
  const feasibility = feasibilityCheck(requirements);
  return {
    domain: domains[0],
    frameworks: DOMAIN_MATRIX[domains[0]].frameworks,
    checklist: [...PERFORMANCE_CHECKLIST, ...A11Y_CHECKLIST],
    warnings: feasibility.warnings,
  };
}
```

## ۸. Decision tree

```
Need VR/AR? → webxr
Need real-time physics? → game
Need large datasets? → data-viz
Need floor plans? → real-estate
Need to sell products? → ecommerce
Need to teach? → education
Otherwise → portfolio or generative-art
```
