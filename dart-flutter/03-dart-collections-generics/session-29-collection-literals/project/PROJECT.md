# پروژهٔ جلسه ۲۹ — Dynamic User Profile

## صورت پروژه
یک user profile بسازید که با collection literals ساخته شود:
- `name` (required)
- `age` (optional — اگر null نیاید)
- `email` (optional)
- `roles` (لیست — اگر خالی نیاید)
- `isActive` (default true)
- `permissions` (map — اگر admin → all permissions)

نمونه:
```dart
var user = {
  'name': 'Ali',
  if (age != null) 'age': age,
  if (email != null) 'email': email,
  'roles': [...roles],
  'isActive': true,
  if (isAdmin) 'permissions': {'all': true},
};
```

## پاسخ
`solution/main.dart`
