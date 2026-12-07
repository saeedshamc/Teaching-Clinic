# جلسه ۹۲ — Garbage Collection و Memory Management

## اهداف یادگیری
- Lua GC (incremental mark-and-sweep)
- collectgarbage options
- weak tables
- memory leaks و جلوگیری

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۱

## collectgarbage

```lua
collectgarbage("collect")   -- اجرای کامل GC
collectgarbage("count")     -- حافظهٔ استفاده‌شده (KB)
collectgarbage("step")      -- یک step
collectgarbage("setpause", n)  -- تنظیم pause
collectgarbage("setstepmul", n) -- تنظیم step multiplier
```

## Weak Tables

```lua
-- weak keys: key حذف می‌شود اگر جای دیگری reference نباشد
local cache = setmetatable({}, {__mode = "k"})

-- weak values: value حذف می‌شود اگر جای دیگری reference نباشد
local cache = setmetatable({}, {__mode = "v"})

-- weak keys and values
local cache = setmetatable({}, {__mode = "kv"})
```

## Memory Leaks

علل رایج:
- closure نگه‌داشتن reference به داده‌های بزرگ
- weak table بدون weak mode
- string concat در loop (temporary strings)
- table.insert بدون clear

## کد این جلسه

`code/main.lua` — GC demos.
`project/solution/` — weak table cache.
