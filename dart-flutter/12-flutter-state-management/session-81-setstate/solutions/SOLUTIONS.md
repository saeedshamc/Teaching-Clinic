# پاسخ تمرین‌های جلسه ۸۱

## آسان
```dart
int _count = 0;
setState(() => _count++);
setState(() => _count--);
setState(() => _count = 0);

bool _isDark = false;
setState(() => _isDark = !_isDark);
```

## متوسط
```dart
// Lifted state
class Parent extends StatefulWidget {
  List<String> _items = [];
  void _addItem(String text) => setState(() => _items.add(text));
  Widget build(context) => Child(items: _items, onAdd: _addItem);
}

class Child extends StatelessWidget {
  final List<String> items;
  final void Function(String) onAdd;
  // ...
}
```

## سخت
```dart
// Todo with categories
List<Todo> _todos = [];
String _filter = 'All';
List<Todo> get _filtered => _todos.where((t) =>
  _filter == 'All' || t.category == _filter
).toList();

// Performance — extract to const widgets
const _StaticHeader(); // doesn't rebuild
```
