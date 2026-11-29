# جلسه ۸۲ — InheritedWidget

## اهداف یادگیری
- InheritedWidget چیست و چرا
- dependOnInheritedWidgetOfExactType
- updateShouldNotify
- of(context) pattern
- InheritedModel برای granular rebuilds
- Theme.of, MediaQuery.of — مثال‌های واقعی
- Performance considerations

## پیش‌نیازها
- جلسه ۸۱ (setState)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### InheritedWidget — shared state down the tree
```dart
class AppState extends InheritedWidget {
  final int counter;
  final VoidCallback increment;

  const AppState({
    super.key,
    required this.counter,
    required this.increment,
    required Widget child,
  }) : super(child: child);

  static AppState of(BuildContext context) {
    return context.dependOnInheritedWidgetOfExactType<AppState>()!;
  }

  @override
  bool updateShouldNotify(AppState oldWidget) {
    return counter != oldWidget.counter;
  }
}
```

### Usage
```dart
// Wrap app
AppState(
  counter: _counter,
  increment: _increment,
  child: MaterialApp(...),
)

// Access anywhere
final state = AppState.of(context);
Text('${state.counter}')
ElevatedButton(onPressed: state.increment, ...)
```

## کد مهم

`lib/main.dart` — دموی theme + counter با InheritedWidget.

## Legacy note
`InheritedWidget` هنوز استفاده می‌شود ولی `Provider`/`Riverpod` راحت‌تر هستند — این‌ها روی InheritedWidget سوارند.

## خطاهای رایج
- `dependOnInheritedWidgetOfExactType` در `initState` → error (context ready نیست)
- `updateShouldNotify` همیشه true → rebuild اضافی
- InheritedWidget برای state که نیاز به update دارد — برای static data از InheritedModel

## جمع‌بندی
InheritedWidget راه Flutter برای propagate data down tree بدون prop drilling است.

**جلسهٔ بعد:** Provider.
