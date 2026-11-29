# جلسه ۱۰۸ — Drift: SQLite تایپ‌سیف با Codegen

## اهداف یادگیری
- Drift چیست و چرا بهتر از sqflite خام است
- تعریف Table با type-safe columns
- `@DriftDatabase` و generated DAOs
- Stream-based queries (reactive)
- Migration با `MigrationStrategy`
- اجرای `build_runner`

## پیش‌نیازها
- جلسه ۱۰۷ (sqflite)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### مشکل sqflite
در sqflite همه چیز `Map<String, dynamic>` است — خطای تایپ در runtime کشف می‌شود، کوئری‌ها string هستند و refactor خطرناک است.

### Drift چه می‌کند؟
Drift (قبلاً Moor) یک ORM روی SQLite است که:
- جدول‌ها را به صورت Dart class تعریف می‌کنید
- کوئری‌ها type-safe تولید می‌شوند
- از `Stream` برای reactive UI پشتیبانی می‌کند
- migration را مدیریت می‌کند

### تعریف جدول
```dart
import 'package:drift/drift.dart';

class Tasks extends Table {
  IntColumn get id => integer().autoIncrement()();
  TextColumn get title => text()();
  TextColumn get description => text().nullable()();
  BoolColumn get completed => boolean().withDefault(const Constant(false))();
  DateTimeColumn get createdAt => dateTime().withDefault(currentDateAndTime)();
}
```

### تعریف Database
```dart
@DriftDatabase(tables: [Tasks])
class AppDatabase extends _$AppDatabase {
  AppDatabase() : super(_openConnection());

  @override
  int get schemaVersion => 1;

  @override
  MigrationStrategy get migration => MigrationStrategy(
    onCreate: (m) => m.createAll(),
    onUpgrade: (m, from, to) async {
      // migration logic
    },
  );
}

LazyDatabase _openConnection() {
  return LazyDatabase(() async {
    final dir = await getApplicationDocumentsDirectory();
    final file = File(p.join(dir.path, 'app.db'));
    return NativeDatabase.createInBackground(file);
  });
}
```

### اجرای Codegen
```bash
dart run build_runner build --delete-conflicting-outputs
```
این فایل `app_database.g.dart` را می‌سازد که `_$AppDatabase` را تولید می‌کند — بدون آن کد compile نمی‌شود.

### استفاده
```dart
final db = AppDatabase();

// Insert — type-safe
await db.into(db.tasks).insert(TasksCompanion.insert(
  title: 'Buy milk',
  description: const Value('2 liters'),
));

// Stream query — reactive
StreamBuilder(
  stream: db.select(db.tasks).watch(),
  builder: (context, snap) { ... }
)

// Update
await (db.update(db.tasks)..where((t) => t.id.equals(id)))
    .write(TasksCompanion(completed: Value(true)));

// Delete
await (db.delete(db.tasks)..where((t) => t.id.equals(id))).go();
```

### Stream-based — مزیت بزرگ
`select(...).watch()` یک `Stream` برمی‌گرداند که هر بار داده تغییر کند emit می‌کند — UI خودکار آپدیت می‌شود بدون setState دستی.

## خطاهای رایج
- فراموش کردن `build_runner build` → `_$AppDatabase` تعریف نشده
- استفاده از `part` اشتباه → نام فایل g.dart باید با part match شود
- `schemaVersion` را فراموش کردن → migration نمی‌تواند کار کند
- فرض کردن drift روی web کار می‌کند — `NativeDatabase` نیاز به sqlite3 native دارد؛ برای web از `WasmDatabase` استفاده کنید

## کد این جلسه
`lib/app_database.dart` تعریف Drift database و `lib/main.dart` UI reactive با StreamBuilder.

## جمع‌بندی
- Drift = ORM type-safe روی SQLite با codegen
- Stream queries برای reactive UI
- Migration با `schemaVersion` و `MigrationStrategy`
- `build_runner` برای تولید `_$` classes

**جلسه بعد:** جلسه ۱۰۹ — Hive/Isar برای NoSQL سریع.
