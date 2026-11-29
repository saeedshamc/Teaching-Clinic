# جلسه ۱۰۷ — sqflite: دیتابیس SQLite محلی

## اهداف یادگیری
- چه زمانی به دیتابیس relational نیاز است
- باز کردن دیتابیس با `openDatabase` و `onCreate`/`onUpgrade`
- CRUD با `insert`, `query`, `update`, `delete`
- تراکنش‌ها و جلوگیری از SQL injection با rawQuery
- نگاشت ردیف‌های DB به مدل‌های Dart

## پیش‌نیازها
- جلسه ۱۰۶ (local storage intro)
- SQL پایه

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### sqflite چیست؟
رابط Flutter برای SQLite — دیتابیس SQL محلی. مناسب برای داده‌های relational: کاربران، پست‌ها، سفارش‌ها با رابطه.

### باز کردن دیتابیس
```dart
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart' as p;

class DatabaseHelper {
  static Database? _db;

  static Future<Database> get db async {
    _db ??= await _open();
    return _db!;
  }

  static Future<Database> _open() async {
    final path = await getDatabasesPath();
    final file = p.join(path, 'app.db');
    return openDatabase(
      file,
      version: 1,
      onCreate: (db, v) async {
        await db.execute('''
          CREATE TABLE users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT,
            created_at INTEGER NOT NULL
          )
        ''');
      },
      onUpgrade: (db, oldV, newV) async {
        // migration logic
      },
    );
  }
}
```

### CRUD
```dart
final db = await DatabaseHelper.db;

// Insert
final id = await db.insert('users', {
  'name': 'Ali',
  'email': 'ali@x.com',
  'created_at': DateTime.now().millisecondsSinceEpoch,
});

// Query all
final rows = await db.query('users', orderBy: 'id DESC');

// Query with where
final rows = await db.query('users',
    where: 'name LIKE ?',
    whereArgs: ['%ali%'],
    orderBy: 'created_at DESC',
    limit: 20);

// Update
await db.update('users', {'name': 'Ali R.'},
    where: 'id = ?', whereArgs: [id]);

// Delete
await db.delete('users', where: 'id = ?', whereArgs: [id]);
```

### SQL injection — همیشه از whereArgs استفاده کنید
```dart
// ❌ خطرناک — injection
await db.rawQuery("SELECT * FROM users WHERE name = '$name'");

// ✅ امن — پارامترized
await db.query('users', where: 'name = ?', whereArgs: [name]);
```

### تراکنش
```dart
await db.transaction((txn) async {
  await txn.insert('users', {...});
  await txn.insert('posts', {...});
  // اگر هر کدام خطا دهد، همه rollback می‌شوند
});
```

### نگاشت به مدل
```dart
class User {
  final int id;
  final String name;
  final String? email;
  const User({required this.id, required this.name, this.email});

  factory User.fromRow(Map<String, dynamic> row) => User(
    id: row['id'] as int,
    name: row['name'] as String,
    email: row['email'] as String?,
  );

  Map<String, dynamic> toRow() => {
    'name': name,
    'email': email,
  };
}
```

## خطاهای رایج
- صدا زدن `openDatabase` در هر بار نیاز → یک بار باز کنید و cache کنید
- فراموش کردن `version` و `onUpgrade` → migration در آینده مشکل می‌شود
- rawQuery با string interpolation → SQL injection
- فراموش کردن `await` روی همهٔ متدها → db async است
- `INTEGER PRIMARY KEY` به‌جای `AUTOINCREMENT` برای idهای زیاد → نه لزوماً، ولی AUTOINCREMENT برای یکتایی مطلق بهتر است

## کد این جلسه
`lib/main.dart` یک Contact Manager با sqflite می‌سازد: add, list, delete, search.

## جمع‌بندی
- sqflite برای دادهٔ relational محلی
- یک Database instance cache کنید
- همیشه whereArgs برای پارامترها
- تراکنش برای عملیات چندمرحله‌ای

**جلسه بعد:** جلسه ۱۰۸ — Drift: SQLite type-safe.
