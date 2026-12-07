# جلسه ۳۶ — Metatable چیست و چرا

## اهداف یادگیری
- مفهوم metatable در Lua
- `setmetatable` و `getmetatable`
- رویدادهای متادیتا (events)
- چرا Lua از کلاس استفاده نمی‌کند

## پیش‌نیازها
- جلسه‌های ۱ تا ۳۵

## Metatable چیست؟

هر table می‌تواند یک **metatable** داشته باشد — جدولی که رفتار table اصلی را تغییر می‌دهد. این مکانیزم پایهٔ همهٔ قابلیت‌های OO در Lua است.

```lua
local mt = {}
local t = setmetatable({}, mt)
print(getmetatable(t) == mt)  -- true
```

## رویدادهای متادیتا

متادیتا می‌تواند توابعی تعریف کند که در رویدادهای خاص صدا زده می‌شوند:

| رویداد | معنی |
|---|---|
| `__index` | خواندن key ناموجود |
| `__newindex` | نوشتن key جدید |
| `__call` | صدا زدن table مثل تابع |
| `__add` و... | عملگرهای حسابی |
| `__tostring` | تبدیل به string |

## چرا نه کلاس؟

LuaOO را با metatable + closure پیاده می‌کند — انعطاف‌پذیرتر و سبک‌تر از inheritance سنتی. در جلسات بعدی می‌بینیم.

## کد این جلسه

`code/main.lua` اساس metatable را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
