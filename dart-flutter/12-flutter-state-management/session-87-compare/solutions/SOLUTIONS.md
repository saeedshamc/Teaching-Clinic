# پاسخ تمرین‌های جلسه ۸۷

## آسان
```dart
// Comparison table در README.md
// هر روش را با همان counter example پیاده کنید
```

## متوسط
```dart
// Performance — benchmark rebuilds
// Provider/Riverpod/Bloc better for large trees
// setState rebuilds whole subtree

// Testing
// Bloc/Riverpod easiest to test (no Flutter dependency)
// Provider medium
// setState hardest
```

## سخت
```dart
// Migration path
// setState → Lifted State → InheritedWidget → Provider → Riverpod/Bloc

// ADR example
# ADR-001: State Management Choice
## Context
We need to manage state for a medium-sized app.
## Decision
We chose Provider because:
- Team is familiar with ChangeNotifier
- App has moderate complexity
- Provider is well-documented
## Consequences
- Easy to learn
- Good performance
- May need to migrate to Riverpod for complex state
```
