# جلسه ۵۰ — StatefulWidget و Lifecycle در Flutter

## اهداف یادگیری
- StatefulWidget چیست و چه زمانی لازم است
- `State` class و `setState`
- Lifecycle methods: `initState`, `didChangeDependencies`, `build`, `dispose`
- `didUpdateWidget` برای prop changes
- `build` تغییر state داد

## پیش‌نیازها
- جلسهٔ ۴۹ (StatelessWidget)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### کی StatefulWidget لازم است؟
وقتی UI به داده‌ای وابسته است که **در طول عمر widget تغییر می‌کند**: counter، form inputs، animation، data fetch.

### ساختار
```dart
class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int _count = 0;

  void _increment() {
    setState(() {
      _count++; // تغییر state → rebuild
    });
  }

  @override
  Widget build(BuildContext context) {
    return Text('Count: $_count');
  }
}
```

### Lifecycle
```
initState()          → یک بار: controllers, listeners, async init
  ↓
didChangeDependencies() → بعد از initState و وقتی dependencies تغییر کند
  ↓
build()              → هر بار که state یا parent تغییر کند
  ↓
didUpdateWidget()    → وقتی parent widget با config جدید rebuild شود
  ↓
deactivate()         → موقتاً از درخت حذف می‌شود
  ↓
dispose()            → برای همیشه حذف شد: cleanup
```

### initState و dispose
```dart
class TimerWidget extends StatefulWidget { ... }

class _TimerWidgetState extends State<TimerWidget> {
  late final Timer _timer;

  @override
  void initState() {
    super.initState(); // همیشه اول
    _timer = Timer.periodic(Duration(seconds: 1), (_) => setState(() {}));
  }

  @override
  void dispose() {
    _timer.cancel();   // cleanup الزامی
    super.dispose();   // همیشه آخر
  }
}
```

### setState
فقط state داخل callback را mark می‌کند برای rebuild:
```dart
setState(() {
  _count++;
  _isLoading = false;
});
```

## کد مهم

`lib/main.dart` — counter با lifecycle logging.

## خطاهای رایج
- فراموش کردن `super.initState()` / `super.dispose()`
- `setState` در `build` → infinite loop
- تغییر state بدون `setState` → UI update نمی‌شود
- فراموش کردن `dispose` برای controllers/timers → memory leak
- `initState` async → از `await` استفاده کنید بعد از super call

## جمع‌بندی
- StatefulWidget = Widget + State object
- `setState` → mark dirty → rebuild
- Lifecycle: init → build → dispose
- همیشه `super.initState()` اول و `super.dispose()` آخر

**جلسهٔ بعد:** ساختار پروژه و pubspec.
