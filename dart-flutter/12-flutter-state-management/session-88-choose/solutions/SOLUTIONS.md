# پاسخ تمرین‌های جلسه ۸۸

## آسان
```dart
// Apply decision tree:
// Small app + simple state → setState
// Medium app + complex state → Riverpod
// Large app + complex state → Bloc
```

## متوسط
```dart
// Migration strategy
// 1. Identify state that needs sharing
// 2. Start with Provider for simple cases
// 3. Migrate complex state to Riverpod/Bloc
// 4. Keep setState for local UI state

// Hybrid approach
// setState → local widget state
// Provider → app-wide simple state
// Bloc → complex business logic
```

## سخت
```markdown
# ADR-001: State Management Choice
## Context
We are building a [app type] with [complexity].
Our team has [experience level].
## Decision
We chose [method] because:
- [reason 1]
- [reason 2]
- [reason 3]
## Consequences
- Positive: [benefits]
- Negative: [drawbacks]
- Mitigation: [how to address drawbacks]
```
