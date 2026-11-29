# پاسخ تمرین‌های جلسه ۱۰۸

## آسان

### ۱. priority
```dart
IntColumn get priority => integer().withDefault(const Constant(0))();
```

### ۲. search
```dart
Stream<List<Task>> searchTasks(String query) {
  return (select(tasks)..where((t) => t.title.like('%$query%'))).watch();
}
```

## متوسط

### ۳. Categories many-to-one
```dart
class Categories extends Table {
  IntColumn get id => integer().autoIncrement()();
  TextColumn get name => text()();
}

class Tasks extends Table {
  // ...
  IntColumn get categoryId => integer().nullable().references(Categories, #id)();
}
```

### ۴. Migration به version 2
```dart
@override
int get schemaVersion => 2;

@override
MigrationStrategy get migration => MigrationStrategy(
  onCreate: (m) => m.createAll(),
  onUpgrade: (m, from, to) async {
    if (from < 2) {
      await m.addColumn(tasks, tasks.priority);
    }
  },
);
```

## سخت

### ۵. watchCompleted
```dart
Stream<List<Task>> watchCompleted() {
  return (select(tasks)..where((t) => t.completed.equals(true))).watch();
}
```

### ۶. Transaction
```dart
await _db.transaction(() async {
  await _db.into(_db.tasks).insert(TasksCompanion.insert(title: 'A'));
  await _db.into(_db.tasks).insert(TasksCompanion.insert(title: 'B'));
});
```
