# پاسخ تمرین‌های جلسه ۶۷

## آسان
```dart
Form(
  key: _formKey,
  child: Column(children: [
    TextFormField(
      decoration: InputDecoration(labelText: 'Email'),
      validator: (v) => v!.contains('@') ? null : 'Invalid email',
      onSaved: (v) => _email = v!,
    ),
    TextFormField(
      obscureText: true,
      validator: (v) => (v?.length ?? 0) >= 6 ? null : 'Min 6 chars',
      onSaved: (v) => _password = v!,
    ),
    ElevatedButton(
      onPressed: () {
        if (_formKey.currentState!.validate()) {
          _formKey.currentState!.save();
        }
      },
      child: Text('Login'),
    ),
  ]),
)
```

## متوسط
```dart
// Step form
int _step = 0;
Widget _buildStep() => switch (_step) {
  0 => _buildPersonalInfo(),
  1 => _buildAddress(),
  _ => _buildReview(),
};

// Custom FormField
FormField<DateTime>(
  validator: (v) => v == null ? 'Required' : null,
  builder: (state) => Column(children: [
    ElevatedButton(onPressed: () => _pickDate(state), child: Text('Pick Date')),
    if (state.hasError) Text(state.errorText!, style: TextStyle(color: Colors.red)),
  ]),
)
```

## سخت
```dart
// Async validation
validator: (v) async {
  if (await usernameExists(v!)) return 'Username taken';
  return null;
}

// Dynamic fields
List<TextEditingController> _controllers = [];
void _addField() => setState(() => _controllers.add(TextEditingController()));
```
