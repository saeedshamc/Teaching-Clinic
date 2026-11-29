# پاسخ تمرین‌های جلسه ۱۴۹

## آسان

### ۱. DELETE appointment
```dart
..delete('/appointments/<id>', (Request request, String id) {
  final index = _appointments.indexWhere((a) => a.id == int.tryParse(id));
  if (index == -1) return _json({'error': 'Not found'}, status: 404);
  _appointments.removeAt(index);
  return Response(204);
})
```

### ۲. Filter doctors
```dart
..get('/doctors', (Request request) {
  final specialty = request.url.queryParameters['specialty'];
  final filtered = specialty == null
      ? _doctors
      : _doctors.where((d) => d.specialty == specialty).toList();
  return _json(filtered.map((d) => d.toJson()).toList());
})
```

## متوسط

### ۳. Pagination
```dart
..get('/appointments', (Request request) {
  final page = int.tryParse(request.url.queryParameters['page'] ?? '1') ?? 1;
  final limit = int.tryParse(request.url.queryParameters['limit'] ?? '10') ?? 10;
  final start = (page - 1) * limit;
  final end = (start + limit).clamp(0, _appointments.length);
  return _json(_appointments.sublist(start, end).map((a) => a.toJson()).toList());
})
```

### ۴. Validation
```dart
bool isValidPhone(String phone) => RegExp(r'^\+?[0-9]{10,15}$').hasMatch(phone);
bool isValidDate(String date) {
  try { DateTime.parse(date); return true; } catch (_) { return false; }
}
```

## سخت

### ۵. Database
```yaml
dependencies:
  sqlite3: ^2.0.0
```
یا `postgres` package برای PostgreSQL.

### ۶. Rate limiting
```dart
class RateLimiter {
  final Map<String, List<DateTime>> _requests = {};
  bool allow(String ip, {int maxRequests = 100, Duration window = const Duration(minutes: 1)}) {
    final now = DateTime.now();
    _requests[ip]?.removeWhere((t) => now.difference(t) > window);
    final count = (_requests[ip] ?? []).length;
    if (count >= maxRequests) return false;
    _requests.putIfAbsent(ip, () => []).add(now);
    return true;
  }
}
```
