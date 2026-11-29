# پاسخ تمرین‌های جلسه ۱۰۹

## آسان

### ۱. tags در Note
```dart
// در Note:
final List<String> tags;

// در TypeAdapter write:
writer.writeStringList(obj.tags);

// در read:
tags: reader.readStringList(),
```

### ۲. پاک کردن همه
```dart
IconButton(
  icon: const Icon(Icons.delete_sweep),
  onPressed: () => _box.clear(),
)
```

## متوسط

### ۳. چند box
```dart
await Hive.openBox<Note>('notes');
await Hive.openBox<dynamic>('settings');
await Hive.openBox<dynamic>('cache');

final notes = Hive.box<Note>('notes');
final settings = Hive.box('settings');
final cache = Hive.box('cache');
```

### ۴. Encryption
```dart
final key = Hive.generateSecureKey();
// کلید را در secure_storage ذخیره کنید
final box = await Hive.openBox('secrets',
    encryptionCipher: HiveAesCipher(key));
```

## سخت

### ۵. Repository با Stream
```dart
class NoteRepository {
  final Box<Note> _box;
  NoteRepository(this._box);

  Stream<List<Note>> watchAll() {
    return _box.watch().map((_) => _box.values.toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt)));
  }

  Future<void> add(Note note) => _box.put(note.id, note);
  Future<void> delete(String id) => _box.delete(id);
  Future<void> togglePin(Note note) async {
    note.pinned = !note.pinned;
    await _box.put(note.id, note);
  }
}
```

### ۶. Migration در TypeAdapter
```dart
class NoteAdapter extends TypeAdapter<Note> {
  @override
  final int typeId = 0;

  @override
  Note read(BinaryReader reader, int byteCount) {
    // خواندن fieldهای قدیمی با چک version
    final version = reader.readByte();
    final id = reader.readString();
    final title = reader.readString();
    // ...
    if (version >= 2) {
      // فیلد جدید
    }
    return Note(...);
  }
}
```
