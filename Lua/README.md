# دورهٔ کامل زبان Lua

آموزش جامع **Lua 5.4** از صفر تا پیشرفته — ۱۱۰ جلسه با تمرین و پروژهٔ عملی.

## پیش‌نیاز
- آشنایی مقدماتی با برنامه‌نویسی
- نصب Lua 5.4 (راهنما در جلسهٔ ۲)

## ساختار
- `SYLLABUS.md` — طرح کامل درس
- `PROGRESS.md` — وضعیت پیشرفت
- `session-XX-name/` — هر جلسه شامل README + code + exercises + solutions + project

## اجرا
```bash
lua session-XX-name/code/main.lua
luac -p session-XX-name/code/main.lua   # بررسی syntax
```

## فازها
| فاز | جلسات | موضوع |
|---|---|---|
| ۰ | ۱–۳ | Setup |
| ۱ | ۴–۲۰ | مبانی (types, operators, tables) |
| ۲ | ۲۱–۳۵ | توابع و Coroutineها |
| ۳ | ۳۶–۵۵ | OOP با Metatables |
| ۴ | ۵۶–۷۵ | Stdlib و I/O |
| ۵ | ۷۶–۹۵ | اکوسیستم و تست |
| ۶ | ۹۶–۱۱۰ | پروژه‌های نهایی |
