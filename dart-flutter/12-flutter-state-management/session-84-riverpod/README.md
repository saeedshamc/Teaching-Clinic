# جلسه ۸۴ — Riverpod

## اهداف یادگیری
- Riverpod vs Provider
- StateProvider, StateNotifierProvider, FutureProvider
- ConsumerWidget و ConsumerStatefulWidget
- ProviderScope و overrides
- ref.watch, ref.read, ref.listen
- AutoDispose و family
- Compile-safe (بدون BuildContext)

## پیش‌نیازها
- جلسه‌های ۸۱–۸۳

## مدت زمان پیشنهادی
۶۵ دقیقه

## درس

### Riverpod — providers
```dart
// Simple state
final counterProvider = StateProvider<int>((ref) => 0);

// Notifier (recommended)
final counterProvider = StateNotifierProvider<CounterNotifier, int>((ref) {
  return CounterNotifier();
});

class CounterNotifier extends StateNotifier<int> {
  CounterNotifier() : super(0);
  void increment() => state++;
  void decrement() => state--;
}
```

### ConsumerWidget
```dart
class CounterView extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final count = ref.watch(counterProvider);
    return Text('$count');
  }
}
```

### ProviderScope
```dart
void main() {
  runApp(ProviderScope(child: MyApp()));
}
```

## کد مهم

`lib/main.dart` — دموی StateNotifierProvider + ConsumerWidget.

## Legacy note
`Provider` هنوز کار می‌کند ولی `Riverpod` بدون BuildContext، compile-safe، و testable تر است.

## خطاهای رایج
- `ref.watch` در `build` → OK، ولی `ref.read` برای one-time reads
- `ref.listen` برای side effects (snackbar, navigation)
- `ProviderScope` را فراموش نکنید → ProviderNotFoundException

## جمع‌بندی
Riverpod نسخهٔ مدرن‌تر و امن‌تر Provider است — بدون BuildContext dependency.

**جلسهٔ بعد:** Bloc/Cubit.
