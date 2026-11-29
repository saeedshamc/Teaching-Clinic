# پاسخ تمرین‌های جلسه ۱۰۷

## آسان

### ۱. email NOT NULL
در `onCreate`:
```sql
email TEXT NOT NULL
```
و در `add` پارامتر email را required کنید.

### ۲. update
```dart
Future<int> update(int id, String name, String phone, String? email) async {
  final db = await DatabaseHelper.db;
  return db.update('contacts',
      {'name': name, 'phone': phone, 'email': email},
      where: 'id = ?', whereArgs: [id]);
}
```

## متوسط

### ۳. many-to-many tags
```sql
CREATE TABLE tags(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE contact_tags(
  contact_id INTEGER REFERENCES contacts(id),
  tag_id INTEGER REFERENCES tags(id),
  PRIMARY KEY(contact_id, tag_id)
);
```

### ۴. onUpgrade
```dart
onUpgrade: (db, oldV, newV) async {
  if (oldV < 2) {
    await db.execute('ALTER TABLE contacts ADD COLUMN email TEXT');
  }
}
```
و `version: 2` را در `openDatabase` بگذارید.

## سخت

### ۵. Stream-based repository
```dart
class ContactRepository {
  final _controller = StreamController<List<Contact>>.broadcast();
  Stream<List<Contact>> watch() => _controller.stream;

  Future<void> _emit() async {
    _controller.add(await all());
  }

  Future<int> add(...) async {
    final id = await db.insert(...);
    await _emit();
    return id;
  }
  // similarly for update/delete
}
```
در UI با `StreamBuilder` استفاده کنید.

### ۶. join
```dart
final rows = await db.rawQuery('''
  SELECT c.*, GROUP_CONCAT(t.name) as tags
  FROM contacts c
  LEFT JOIN contact_tags ct ON ct.contact_id = c.id
  LEFT JOIN tags t ON t.id = ct.tag_id
  GROUP BY c.id
''');
```
سپس `row['tags']` را با `split(',')` به chips تبدیل کنید.
