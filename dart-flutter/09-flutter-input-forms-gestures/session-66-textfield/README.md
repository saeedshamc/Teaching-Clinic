# جلسه ۶۶ — TextField و Input

## اهداف یادگیری
- TextField و TextFormField
- InputDecoration و styling
- Controller و focus management
- onChanged, onSubmitted, onEditingComplete
- Obscure text (password)
- Input formatters (digits, length)
- Keyboard type و textInputAction
- Autofill hints

## پیش‌نیازها
- جلسه‌های ۴۸–۶۵

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### TextField — ورودی ساده
```dart
TextField(
  controller: _controller,
  decoration: InputDecoration(
    labelText: 'Username',
    hintText: 'Enter username',
    prefixIcon: Icon(Icons.person),
    border: OutlineInputBorder(),
  ),
  onChanged: (value) {},
  onSubmitted: (value) {},
)
```

### Controller — کنترل متن
```dart
final _controller = TextEditingController();
_controller.text = 'Hello';
_controller.addListener(() {});
_controller.dispose(); // مهم!
```

### FocusNode — مدیریت فوکوس
```dart
final _focusNode = FocusNode();
TextField(focusNode: _focusNode);
_focusNode.requestFocus();
_focusNode.unfocus();
```

## کد مهم

`lib/main.dart` — دموی همهٔ TextField variants.

## خطاهای رایج
- `TextEditingController` را dispose نکردن → memory leak
- `setState` در `onChanged` برای هر keystroke → کند می‌شود، debounce کنید
- `readOnly` vs `enabled` — readOnly فوکوس می‌گیرد، enabled نه

## جمع‌بندی
TextField پایهٔ همهٔ فرم‌هاست — controller و focus را درست مدیریت کنید.

**جلسهٔ بعد:** Form و Validation.
