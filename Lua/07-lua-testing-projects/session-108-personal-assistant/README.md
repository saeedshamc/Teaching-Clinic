# جلسه ۱۱۰ — پروژه ۱۵ (Capstone): Personal Assistant

## اهداف یادگیری
- ترکیب همهٔ مفاهیم دوره
- command parsing
- plugin architecture
- scheduling و reminders
- persistence
- CLI interface

## پیش‌نیازها
- همهٔ جلسات ۱ تا ۱۰۹

## صورت مسئله

یک Personal Assistant در Lua بسازید که:
- دستورهای متنی parsing کند
- notes، reminders، calculator، weather mock داشته باشد
- plugin system داشته باشد
- persistence با JSON داشته باشد
- scheduling با coroutine داشته باشد

## ساختار

```
assistant/
├── init.lua       -- Assistant اصلی
├── parser.lua     -- Command parser
├── plugins/       -- دستورات مختلف
│   ├── notes.lua
│   ├── reminders.lua
│   ├── calc.lua
│   └── system.lua
├── storage.lua    -- Persistence
└── scheduler.lua  -- Coroutine scheduler
```

## کد این جلسه

`code/assistant/` — assistant کامل.
`code/main.lua` — دمو interactive.
