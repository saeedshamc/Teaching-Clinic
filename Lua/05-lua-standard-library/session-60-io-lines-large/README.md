# جلسه ۶۰ — `io.lines` و پردازش فایل‌های بزرگ

## اهداف یادگیری
- `io.lines` برای iteration روی فایل
- پردازش فایل‌های بزرگ بدون لود در حافظه
- memory-efficient file processing
- خطا در میانهٔ فایل

## پیش‌نیازها
- جلسه ۵۹

## `io.lines`

```lua
for line in io.lines("bigfile.txt") do
  -- پردازش هر خط
end
```

معادل `io.open` + `file:lines` ولی file را خودش مدیریت می‌کند.

## مثال‌ها

```lua
-- شمارش خطوط
local count = 0
for _ in io.lines("file.txt") do count = count + 1 end

-- یافتن خط خاص
local i = 0
for line in io.lines("file.txt") do
  i = i + 1
  if line:match("ERROR") then print(i, line) end
end
```

## کد این جلسه

`code/main.lua` پردازش فایل بزرگ را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
