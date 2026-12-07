# جلسه ۶۲ — `string.format`

## اهداف یادگیری
- `string.format` برای formatting
- format specifiers
- number formatting
- padding و alignment

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۱

## Format Specifiers

```lua
string.format("%d", 42)        -- integer
string.format("%s", "hello")   -- string
string.format("%.2f", 3.14159) -- float با ۲ رقم
string.format("%5d", 42)       -- width 5
string.format("%-5d", 42)      -- left-align
string.format("%05d", 42)      -- zero-pad
string.format("%x", 255)       -- hex
string.format("%o", 8)         -- octal
string.format("%%")            -- literal %
```

## مثال‌های پیشرفته

```lua
string.format("%10.2f", 3.14159)   -- "      3.14"
string.format("%-10s|", "left")    -- "left      |"
string.format("%q", 'he said "hi"') -- escaped string
```

## کد این جلسه

`code/main.lua` formatهای مختلف را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
