# جلسه ۲۸ — Coroutine API کامل

## اهداف یادگیری
- `coroutine.create/resume/yield/status`
- `coroutine.wrap` برای ساده‌تر کردن
- `coroutine.running` و `coroutine.isyieldable`
- error handling در coroutine
- coroutine به‌عنوان iterator

## پیش‌نیازها
- جلسه‌های ۱–۲۷

## coroutine API

```lua
coroutine.create(f)     -- coroutine object
coroutine.resume(co, ...)  -- resume با آرگومان‌ها
coroutine.yield(...)    -- yield با مقادیر
coroutine.status(co)    -- وضعیت
coroutine.wrap(f)       -- تابع resume شده
coroutine.running()     -- coroutine فعلی
coroutine.isyieldable() -- آیا yield ممکن است؟
```

## coroutine.wrap — ساده‌تر

```lua
local gen = coroutine.wrap(function()
  for i = 1, 5 do
    coroutine.yield(i)
  end
end)

for i = 1, 5 do
  print(gen())  -- 1 2 3 4 5
end
```

## coroutine.running

```lua
local co = coroutine.create(function()
  print("running:", coroutine.running())
end)
coroutine.resume(co)
-- خارج از coroutine: print(coroutine.running()) → thread اصلی یا nil
```

## coroutine.isyieldable

```lua
local function test()
  print("yieldable:", coroutine.isyieldable())
  coroutine.yield()
end
local co = coroutine.create(test)
coroutine.resume(co)
-- در main thread: coroutine.isyieldable() → false
```

## Error handling

```lua
local co = coroutine.create(function()
  error("oops")
end)

local ok, err = coroutine.resume(co)
print(ok, err)  -- false, error message
```

## Coroutine به‌عنوان Iterator

```lua
local function iter(t)
  local i = 0
  return coroutine.wrap(function()
    while true do
      i = i + 1
      if t[i] then coroutine.yield(i, t[i]) end
    end
  end)
end

local t = {"a", "b", "c"}
for i, v in iter(t) do
  print(i, v)
end
```

## کد این جلسه

`code/main.lua` coroutine API را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
