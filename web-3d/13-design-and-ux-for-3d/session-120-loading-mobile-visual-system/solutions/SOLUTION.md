# راه‌حل تمرین‌های جلسهٔ ۱۲۰

## ۱. Loading config

```ts
const config = LOADING_CONFIGS.slow;
// minDisplayTime: 500ms, progressStyle: 'bar', skeletonEnabled: true
// Good for product models
```

## ۲. Touch target

```ts
isAccessibleTouchTarget(44, 44) → true
isAccessibleTouchTarget(40, 40) → false
isAccessibleTouchTarget(48, 48) → true
```

## ۳. Loading progress

```ts
const loader = new LoadingProgress(500);
loader.start();
loader.update(100);
// Immediately: canComplete() → false (elapsed < 500ms)
// After 500ms: canComplete() → true
```

## ۴. Breakpoints

```ts
getBreakpoint(375) → 'mobile'
getBreakpoint(800) → 'tablet'
getBreakpoint(1200) → 'desktop'
getBreakpoint(1600) → 'wide'
```

## ۵. Design tokens

```ts
const darkTokens = {
  ...DEFAULT_TOKENS,
  colors: {
    ...DEFAULT_TOKENS.colors,
    background: '#000000',
    surface: '#111111',
  },
};
```

## ۶. Visual system audit

```ts
function auditTokens(code: string): string[] {
  const hardcoded = code.match(/#[0-9a-f]{6}/gi);
  return hardcoded ? ['Found hardcoded colors'] : ['Using tokens'];
}
```

## ۷. Loading state machine

```ts
type State = 'idle' | 'loading' | 'loaded' | 'error';
class LoadingStateMachine {
  private state: State = 'idle';
  private retries = 0;
  
  load() {
    this.state = 'loading';
    try {
      // ... load
      this.state = 'loaded';
    } catch {
      this.state = 'error';
      if (this.retries < 3) this.retry();
    }
  }
}
```

## ۸. Responsive component

```tsx
function ResponsiveTable() {
  const bp = getBreakpoint(window.innerWidth);
  return bp === 'mobile' ? <MobileCard /> : <DesktopTable />;
}
```
