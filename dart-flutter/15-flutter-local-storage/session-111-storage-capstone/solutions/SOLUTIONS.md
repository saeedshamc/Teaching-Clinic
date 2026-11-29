# پاسخ تمرین‌های جلسه ۱۱۱

## آسان

### ۱. moodNote
```dart
// در JournalEntry:
final String? moodNote;
// در TypeAdapter read/write اضافه کنید
```

### ۲. Incognito mode
```dart
bool get incognito => prefs.getBool('incognito') ?? false;
Future<void> setIncognito(bool v) => prefs.setBool('incognito', v);
```
در `JournalStorage` اگر incognito فعال است، به‌جای Hive از `List<JournalEntry>` در حافظه استفاده کنید.

## متوسط

### ۳. Stream-based JournalStorage
```dart
Stream<List<JournalEntry>> watchAll() {
  return box.watch().map((_) => all);
}
```

### ۴. Refresh token
```dart
static const _refreshKey = 'refresh_token';

static Future<void> saveTokens(String access, String refresh) async {
  await _storage.write(key: _tokenKey, value: access);
  await _storage.write(key: _refreshKey, value: refresh);
}

static Future<String?> getRefreshToken() =>
    _storage.read(key: _refreshKey);
```

## سخت

### ۵. Export/Import
```dart
Future<String> exportAll() async {
  final entries = box.values.map((e) => {
    'id': e.id,
    'title': e.title,
    'body': e.body,
    'mood': e.mood.name,
    'tags': e.tags,
    'createdAt': e.createdAt.toIso8601String(),
  }).toList();
  return const JsonEncoder.withIndent('  ').convert(entries);
}

Future<void> importAll(String json) async {
  final list = jsonDecode(json) as List;
  for (final e in list) {
    await box.put(e['id'], JournalEntry(
      id: e['id'],
      title: e['title'],
      body: e['body'],
      mood: Mood.values.byName(e['mood']),
      tags: (e['tags'] as List).cast<String>(),
      createdAt: DateTime.parse(e['createdAt']),
    ));
  }
}
```

### ۶. Migration به Drift
جدول `journal_entries` در Drift تعریف کنید و یک بار در startup داده‌های Hive را بخوانید و به Drift منتقل کنید، سپس Hive box را پاک کنید.
