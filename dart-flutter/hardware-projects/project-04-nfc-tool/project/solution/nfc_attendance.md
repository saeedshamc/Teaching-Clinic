# پاسخ پروژهٔ NFC Attendance

```dart
// ذخیره UID هر نفر
final uid = tag.data['identifier'];
// در DB: employee_id → uid mapping
// چک کردن: آیا uid در DB هست؟ → attendance record
```
