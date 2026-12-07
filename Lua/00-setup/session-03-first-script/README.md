# جلسه ۳ — اولین اسکریپت و خطاهای syntax

## اهداف یادگیری
- ساختار یک فایل Lua
- کامنت‌گذاری
- خواندن خطاهای syntax و runtime
- `luac -p` برای بررسی syntax

## پیش‌نیازها
- جلسه‌های ۱ و ۲

## ساختار فایل Lua

یک فایل Lua از بالا به پایین اجرا می‌شود:

```lua
-- این کامنت تک‌خطی است
--[[
  این کامنت چندخطی است
]]

-- کد واقعی
print("Hello")
```

## کامنت‌ها

```lua
-- تک‌خطی
--[[
چندخطی
می‌تواند چند خط باشد
]]
---[[
  این کامنت documentation است (برای LDoc)
]]
```

## انواع خطا

### ۱. Syntax error — هنگام parse
```lua
print("hello"  -- فراموش کردن )
-- line 1: unexpected symbol near 'EOF'
```

### ۲. Runtime error — هنگام اجرا
```lua
print(undefined_variable)  -- nil است ولی OK
print(undefined_variable.x)  -- attempt to index a nil value
```

### ۳. Semantic error — منطق اشتباه
```lua
-- کد اجرا می‌شود ولی نتیجه غلط است
```

## خواندن پیام خطا

```
lua: code/main.lua:5: attempt to perform arithmetic on a nil value (local 'x')
stack traceback:
    code/main.lua:5: in main chunk
    [C]: in ?
```

- `code/main.lua:5` → خط ۵ فایل
- `attempt to perform arithmetic on a nil value` → نوع خطا
- `stack traceback` → مسیر فراخوانی

## دیباگ ساده

```lua
print("رسیدم به اینجا")  -- checkpoint
print("x =", x)           -- وضعیت متغیر
```

## ابزارهای کمک

```bash
luac -p code/main.lua   # syntax check بدون اجرا
lua -e "print(loadfile('code/main.lua'))"  # آیا کامپایل می‌شود؟
```

## کد این جلسه

`code/main.lua` چند مثال از syntax صحیح و چند خطای نمونه را نشان می‌دهد (خطاها کامنت شده‌اند تا اجرا نشوند).

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
