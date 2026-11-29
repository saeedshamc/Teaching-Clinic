# پاسخ تمرین‌های جلسه ۵۰

## آسان
```dart
class Counter extends StatefulWidget {
  const Counter({super.key});
  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int _count = 0;
  @override
  Widget build(BuildContext context) =>
      TextButton(onPressed: () => setState(() => _count++), child: Text('$_count'));
}
```

## متوسط
```dart
class _MyState extends State<MyWidget> {
  late final TextEditingController _controller;

  @override
  void initState() {
    super.initState();
    _controller = TextEditingController();
  }

  @override
  void didUpdateWidget(MyWidget old) {
    super.didUpdateWidget(old);
    if (widget.title != old.title) { /* react */ }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }
}
```

## سخت
```dart
// Form validation
final _formKey = GlobalKey<FormState>();
String? _validate(String? v) => (v == null || v.isEmpty) ? 'Required' : null;

// Timer با pause/resume
Timer? _timer;
void _pause() { _timer?.cancel(); _timer = null; }
void _resume() { _timer = Timer.periodic(...); }
```
