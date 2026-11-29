# جلسه ۸۳ — Provider

## اهداف یادگیری
- Provider package setup
- ChangeNotifier و notifyListeners
- Provider, Consumer, Selector
- MultiProvider برای multiple providers
- context.read vs context.watch vs context.select
- ChangeNotifierProvider
- Provider vs InheritedWidget

## پیش‌نیازها
- جلسه‌های ۸۱–۸۲

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### ChangeNotifier — state holder
```dart
class Counter extends ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void increment() {
    _count++;
    notifyListeners(); // triggers rebuild
  }
}
```

### Provider setup
```dart
MultiProvider(
  providers: [
    ChangeNotifierProvider(create: (_) => Counter()),
    ChangeNotifierProvider(create: (_) => ThemeState()),
  ],
  child: MaterialApp(...),
)
```

### Consumer — rebuild on change
```dart
Consumer<Counter>(
  builder: (context, counter, child) {
    return Text('${counter.count}');
  },
)
```

### context.read/watch/select
```dart
context.read<Counter>().increment(); // no rebuild, just call
context.watch<Counter>().count; // rebuild on change
context.select<Counter, int>((c) => c.count); // selective rebuild
```

## کد مهم

`lib/main.dart` — دموی counter + theme با Provider.

## Legacy note
`Provider` هنوز پرکاربرد است ولی `Riverpod` (جلسه ۸۴) compile-safe تر و بدون BuildContext است.

## خطاهای رایج
- `context.read` در build → error (use watch)
- `notifyListeners` بعد از dispose → error
- Provider در جای اشتباه → ProviderNotFoundException

## جمع‌بندی
Provider wrapper ساده برای InheritedWidget + ChangeNotifier است.

**جلسهٔ بعد:** Riverpod.
