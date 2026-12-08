# پروژه جلسه ۹۶ — Task Manager CLI

## صورت مسئله
یک Task Manager CLI کامل بسازید با معماری modular:

```
task_manager/
├── task.rb          # Task model با validation
├── storage.rb       # JSON persistence
├── cli.rb           # CLI parser و commands
└── main.rb          # entry point
```

##rubric ارزیابی
- [ ] `task.rb` — Task model با to_h/from_h
- [ ] `storage.rb` — JSON load/save با atomic write
- [ ] `cli.rb` — subcommands: add, list, done, delete, stats, show
- [ ] ANSI colors برای UX
- [ ] Validation برای input
- [ ] Error handling با exit codes
- [ ] `--help` flag
