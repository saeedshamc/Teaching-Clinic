# جلسه ۶۱ — `os` زمان و تاریخ

## اهداف یادگیری
- `os.time`, `os.date`, `os.clock`
- time formatting
- date arithmetic
- benchmarking با `os.clock`

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۰

## توابع اصلی

```lua
os.time()           -- Unix timestamp
os.time({year=2024, month=1, day=1})  -- timestamp از table
os.date("*t")       -- table تاریخ فعلی
os.date("%Y-%m-%d") -- format string
os.clock()          -- CPU time برای benchmark
os.difftime(t1, t2) -- اختلاف دو timestamp
```

## Format codes

`%Y` year, `%m` month, `%d` day, `%H` hour, `%M` min, `%S` sec, `%A` weekday name

## کد این جلسه

`code/main.lua` توابع os را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
