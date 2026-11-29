# پاسخ تمرین‌های جلسه ۸۲

## آسان
```dart
class AppState extends InheritedWidget {
  final int counter;
  final VoidCallback increment;
  const AppState({required this.counter, required this.increment, required super.child});

  static AppState of(BuildContext context) =>
    context.dependOnInheritedWidgetOfExactType<AppState>()!;

  @override
  bool updateShouldNotify(AppState oldWidget) => counter != oldWidget.counter;
}

// Usage
AppState(counter: _counter, increment: _increment, child: ...)
final state = AppState.of(context);
```

## متوسط
```dart
// InheritedModel for granular rebuilds
class AppState extends InheritedModel<String> {
  @override
  bool updateShouldNotifyDependent(AppState oldWidget, Set<String> dependencies) {
    if (dependencies.contains('counter')) return counter != oldWidget.counter;
    if (dependencies.contains('theme')) return isDark != oldWidget.isDark;
    return false;
  }
}

// Usage with aspect
final counter = AppState.of(context, aspect: 'counter').counter;
```

## سخت
```dart
// Custom InheritedWidget
class UserState extends InheritedWidget {
  final User user;
  final void Function(User) updateUser;
  // ...
}

// Performance — only rebuild when needed
@override
bool updateShouldNotify(AppState oldWidget) {
  return counter != oldWidget.counter || isDark != oldWidget.isDark;
}
```
