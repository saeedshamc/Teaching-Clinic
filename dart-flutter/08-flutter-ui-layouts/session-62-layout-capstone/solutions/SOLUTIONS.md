# پاسخ تمرین‌های جلسه ۶۲

## آسان
```bash
flutter run
# روی محصول "Add" بزنید → cart badge افزایش می‌یابد
# روی cart icon بزنید → bottom sheet باز می‌شود
```

## متوسط
```dart
// Search
onChanged: (v) => setState(() => _search = v),

// Cart update
void _updateQuantity(int index, int delta) {
  setState(() {
    _cart[index].quantity += delta;
    if (_cart[index].quantity <= 0) _cart.removeAt(index);
  });
}
```

## سخت
```dart
// Responsive grid
LayoutBuilder(
  builder: (context, constraints) {
    final columns = constraints.maxWidth > 800 ? 4 : constraints.maxWidth > 500 ? 3 : 2;
    return GridView.builder(gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
      crossAxisCount: columns, ...));
  },
)

// Cart persistence — shared_preferences
await prefs.setString('cart', jsonEncode(cart.map((i) => i.toJson()).toList()));
```
