# جلسه ۶۷ — Form و Validation

## اهداف یادگیری
- Form widget و GlobalKey<FormState>
- TextFormField با validator
- FormField سفارشی
- AutovalidateMode
- onSaved و Form.of(context).save()
- Validation errors و success states
- Multi-step forms

## پیش‌نیازها
- جلسه ۶۶ (TextField)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Form — ساختار پایه
```dart
final _formKey = GlobalKey<FormState>();

Form(
  key: _formKey,
  child: Column(children: [
    TextFormField(
      validator: (value) => value!.isEmpty ? 'Required' : null,
      onSaved: (value) => _name = value,
    ),
    ElevatedButton(
      onPressed: () {
        if (_formKey.currentState!.validate()) {
          _formKey.currentState!.save();
        }
      },
      child: Text('Submit'),
    ),
  ]),
)
```

### Validatorهای رایج
```dart
validator: (v) {
  if (v == null || v.isEmpty) return 'Required';
  if (v.length < 3) return 'Min 3 chars';
  if (!v.contains('@')) return 'Invalid email';
  return null;
}
```

## کد مهم

`lib/main.dart` — فرم با چند فیلد و validation.

## خطاهای رایج
- `GlobalKey<FormState>` را در build دوباره نساختن — در State نگه دارید
- `validate()` قبل از `save()` — save فقط valid data را ذخیره می‌کند
- `autovalidateMode: AutovalidateMode.onUserInteraction` برای live validation

## جمع‌بندی
Form + TextFormField راه استاندارد validation در Flutter است.

**جلسهٔ بعد:** Gesture و Drag.
