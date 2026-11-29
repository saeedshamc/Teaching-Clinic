# پروژهٔ جلسه ۴۵ — Legacy Code Migration

## صورت پروژه
یک legacy class را به null safety migrate کنید:
- `LegacyUser` — class قدیمی با nullable fields
- `LegacyPost` — class قدیمی با nullable relations
- `LegacyComment` — class قدیمی با nullable author
- `MigrationHelper` — helper برای migration
- همه را به null safety تبدیل کنید
- `safe` getters برای backward compatibility

نمونه:
```
LegacyUser: name=Ali, age=null → safe defaults
LegacyPost: title=Hello, author=null → safe handling
```

## پاسخ
`solution/main.dart`
