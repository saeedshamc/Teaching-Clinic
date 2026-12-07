# جلسه ۵۹ — `io` و کار با فایل‌ها

## اهداف یادگیری
- `io.open` برای خواندن/نوشتن فایل
- file modes (`r`, `w`, `a`, `r+`)
- `file:read`, `file:write`, `file:lines`
- error handling برای file operations

## پیش‌نیازها
- جلسه‌های ۱ تا ۵۸

## File Modes

| Mode | معنی |
|---|---|
| `r` | read (باید وجود داشته باشد) |
| `w` | write (ایجاد/بازنویسی) |
| `a` | append |
| `r+` | read+write |
| `w+` | write+read (truncate) |
| `b` | binary (روی Unix تفاوتی ندارد) |

## مثال

```lua
local f = io.open("test.txt", "w")
f:write("hello\n")
f:close()

local f2 = io.open("test.txt", "r")
local content = f2:read("*a")  -- all
f2:close()
```

## کد این جلسه

`code/main.lua` file operations را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
