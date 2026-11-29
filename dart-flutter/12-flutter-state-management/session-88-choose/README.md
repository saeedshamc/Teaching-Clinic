# جلسه ۸۸ — انتخاب استراتژی State Management

## اهداف یادگیری
- Decision framework برای انتخاب روش
- App size و complexity matrix
- Team expertise considerations
- Migration strategy
- Hybrid approaches
- Common pitfalls
- Real-world examples

## پیش‌نیازها
- جلسه‌های ۸۱–۸۷

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### Decision Framework

```
App Size?
├── Small (1-5 screens) → setState / Provider
├── Medium (5-15 screens) → Provider / Riverpod
└── Large (15+ screens) → Riverpod / Bloc

State Complexity?
├── Simple (counter, theme) → setState / Provider
├── Medium (forms, lists) → Provider / Riverpod
└── Complex (multi-step, async) → Bloc / Riverpod

Team Experience?
├── Beginners → setState / Provider
├── Intermediate → Riverpod / Provider
└── Advanced → Bloc / Riverpod
```

### Hybrid Approach
- setState برای local UI state
- Provider برای app-wide state
- Bloc برای complex business logic
- GetX برای rapid prototyping

## کد مهم

`lib/main.dart` — decision tree و examples.

## جمع‌بندی
انتخاب بر اساس app needs، team skills، و long-term maintainability است.

**جلسهٔ بعد:** پروژهٔ State Management.
