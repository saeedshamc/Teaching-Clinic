# پروژهٔ جلسه ۴۶ — Web Migration Tool

## صورت پروژه
یک migration tool بسازید که:
- `MigrationAnalyzer` — فایل‌های dart:html را پیدا کند
- `MigrationTransformer` — dart:html به package:web تبدیل کند
- `MigrationReporter` — گزارش migration
- `WebMigrator` — orchestration
- `main()` — CLI برای migration

نمونه:
```
Found 3 files using dart:html
Migrating file1.dart...
  ✓ Replaced dart:html with package:web
  ✓ Updated element.text → element.textContent
  ✓ Updated element.classes → element.classList
Migration complete: 3 files updated
```

## پاسخ
`solution/main.dart`
