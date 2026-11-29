# جلسه ۸۱ — setState و Lifted State

## اهداف یادگیری
- setState و State lifecycle
- StatefulWidget vs StatelessWidget
- Lifted State pattern
- Callback functions برای child → parent
- keys برای list items
- Performance considerations
- When to use setState vs other solutions

## پیش‌نیازها
- جلسه‌های ۴۸–۸۰

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### setState — basic state
```dart
class Counter extends StatefulWidget { ... }

class _CounterState extends State<Counter> {
  int _count = 0;

  void _increment() {
    setState(() => _count++); // triggers rebuild
  }

  @override
  Widget build(BuildContext context) {
    return Text('Count: $_count');
  }
}
```

### Lifted State — parent owns state
```dart
// Parent owns the state
class Parent extends StatefulWidget {
  int _value = 0;

  void _updateValue(int newValue) {
    setState(() => _value = newValue);
  }

  @override
  Widget build(BuildContext context) {
    return Child(
      value: _value,
      onChanged: _updateValue, // callback to parent
    );
  }
}

// Child is stateless, receives value + callback
class Child extends StatelessWidget {
  final int value;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => onChanged(value + 1),
      child: Text('Value: $value'),
    );
  }
}
```

## کد مهم

`lib/main.dart` — دموی setState و lifted state.

## خطاهای رایج
- `setState` در `build` → infinite loop
- Mutation بدون setState → UI update نمی‌شود
- State در widget اشتباه → data loss در rebuild

## جمع‌بندی
setState برای simple local state؛ Lifted State برای shared state بین siblings.

**جلسهٔ بعد:** InheritedWidget.
