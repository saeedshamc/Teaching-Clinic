# جلسه ۹۶ — پروژه ۱: Task Manager CLI

## اهداف یادگیری
- ساخت CLI کامل با subcommands
- JSON persistence
- OOP design برای domain model
- error handling و validation
- رنگ ANSI برای UX

## صورت مسئله
یک Task Manager CLI بسازید که:

1. **add** — افزودن task جدید
2. **list** — لیست taskها (با filter بر اساس status)
3. **done** — علامت‌گذاری task به عنوان done
4. **delete** — حذف task
5. **stats** — آمار taskها

## معماری

```
task_manager/
├── task.rb          # Task model
├── storage.rb       # JSON persistence
├── cli.rb           # CLI parser و commands
└── main.rb          # entry point
```

##rubric ارزیابی
- [ ] `add` task جدید بسازد
- [ ] `list` taskها را با status filter نشان دهد
- [ ] `done` task را update کند
- [ ] `delete` task را حذف کند
- [ ] `stats` آمار درست بدهد
- [ ] JSON file persistence کار کند
- [ ] ANSI colors در خروجی
- [ ] Validation برای input خالی
