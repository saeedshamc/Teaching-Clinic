# جلسه ۶۴ — `utf8` library

## اهداف یادگیری
- `utf8` برای Unicode support
- `utf8.charpattern`, `utf8.codes`, `utf8.len`, `utf8.offset`
- تفاوت byte vs character
- UTF-8 encoding basics

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۳

## توابع اصلی

```lua
utf8.charpattern  -- pattern برای یک UTF-8 char
utf8.codes(s)     -- iterate over codepoints
utf8.len(s)       -- تعداد characters (نه bytes)
utf8.offset(s, n) -- byte offset کاراکتر n
utf8.codepoint(s, i) -- codepoint در position i
```

## مثال

```lua
local s = "سلام دنیا"  -- فارسی
print(#s)              -- bytes (بیشتر)
print(utf8.len(s))     -- characters
for _, cp in utf8.codes(s) do print(cp) end
```

## نکته

Lua strings byte-based هستند — `utf8` برای کار با Unicode characters است.

## کد این جلسه

`code/main.lua` utf8 functions را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
