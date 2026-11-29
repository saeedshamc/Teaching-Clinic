# پاسخ تمرین‌های جلسه ۸۴

## آسان
```dart
final counterProvider = StateProvider<int>((ref) => 0);

class CounterView extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final count = ref.watch(counterProvider);
    return Text('$count');
  }
}
```

## متوسط
```dart
final userProvider = FutureProvider<User>((ref) async {
  return await fetchUser();
});

// Async handling
userAsync.when(
  data: (user) => UserView(user),
  loading: () => CircularProgressIndicator(),
  error: (err, stack) => Text('Error: $err'),
)

// ConsumerStatefulWidget
class MyWidget extends ConsumerStatefulWidget { ... }
class _MyWidgetState extends ConsumerState<MyWidget> { ... }
```

## سخت
```dart
// AutoDispose
final tempProvider = StateProvider.autoDispose<int>((ref) => 0);

// Family
final itemProvider = FutureProvider.family<Item, String>((ref, id) async {
  return await fetchItem(id);
});

// ref.listen for side effects
ref.listen(counterProvider, (prev, next) {
  if (next > 10) showSnackBar('High count!');
});
```
