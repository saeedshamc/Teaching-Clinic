# پاسخ تمرین‌های جلسه ۸۳

## آسان
```dart
class Counter extends ChangeNotifier {
  int _count = 0;
  int get count => _count;
  void increment() { _count++; notifyListeners(); }
}

MultiProvider(
  providers: [ChangeNotifierProvider(create: (_) => Counter())],
  child: MaterialApp(...),
)

Consumer<Counter>(
  builder: (context, counter, child) => Text('${counter.count}'),
)
```

## متوسط
```dart
MultiProvider(
  providers: [
    ChangeNotifierProvider(create: (_) => Counter()),
    ChangeNotifierProvider(create: (_) => ThemeState()),
  ],
  child: MaterialApp(...),
)

// context.read — no rebuild
onPressed: () => context.read<Counter>().increment()

// context.watch — rebuild on change
final counter = context.watch<Counter>().count;
```

## سخت
```dart
// Selector — selective rebuild
context.select<Counter, int>((c) => c.count);

// FutureProvider
final userProvider = FutureProvider<User>((ref) async {
  return await fetchUser();
});

Consumer<User?>(
  builder: (context, user, child) => user == null ? Loading() : UserView(user),
)
```
