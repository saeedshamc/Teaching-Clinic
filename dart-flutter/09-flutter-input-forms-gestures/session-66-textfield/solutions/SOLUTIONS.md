# پاسخ تمرین‌های جلسه ۶۶

## آسان
```dart
TextField(
  decoration: InputDecoration(
    labelText: 'Search',
    prefixIcon: Icon(Icons.search),
    suffixIcon: Icon(Icons.filter),
  ),
)

TextField(
  obscureText: _obscure,
  decoration: InputDecoration(
    suffixIcon: IconButton(
      icon: Icon(_obscure ? Icons.visibility : Icons.visibility_off),
      onPressed: () => setState(() => _obscure = !_obscure),
    ),
  ),
)
```

## متوسط
```dart
TextField(
  keyboardType: TextInputType.phone,
  inputFormatters: [
    FilteringTextInputFormatter.digitsOnly,
    LengthLimitingTextInputFormatter(11),
  ],
)

// Debounce
Timer? _debounce;
onChanged: (v) {
  _debounce?.cancel();
  _debounce = Timer(Duration(milliseconds: 300), () => search(v));
}
```

## سخت
```dart
TextField(
  maxLines: null, // auto-expand
  minLines: 1,
  keyboardType: TextInputType.multiline,
)

class NationalIdFormatter extends TextInputFormatter {
  @override
  TextEditingValue formatEditUpdate(oldValue, newValue) {
    // validate کد ملی
  }
}
```
