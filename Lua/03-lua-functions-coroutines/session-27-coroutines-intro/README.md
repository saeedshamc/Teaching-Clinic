# جلسه ۲۷ — Coroutineها: مقدمه

## اهداف یادگیری
- coroutine چیست و چرا
- cooperative multitasking
- `coroutine.create`, `coroutine.resume`, `coroutine.yield`, `coroutine.status`
- coroutine به‌عنوان generator

## پیش‌نیازها
- جلسه‌های ۱–۲۶

## Coroutine چیست؟

Coroutine یک thread سبک‌وزن است که **cooperative** است — خودش تصمیم می‌گیرد کی اجرا شود و کی yield کند. برخلاف OS threads، coroutine ها در یک thread اجرا می‌شوند.

```lua
local co = coroutine.create(function()
  print("start")
  coroutine.yield()
  print("middle")
  coroutine.yield()
  print("end")
end)

print(coroutine.status(co))  -- suspended
coroutine.resume(co)          -- start
print(coroutine.status(co))  -- suspended
coroutine.resume(co)          -- middle
coroutine.resume(co)          -- end
print(coroutine.status(co))  -- dead
```

## coroutine.create

```lua
local co = coroutine.create(function(a, b)
  print("args:", a, b)
  local x = coroutine.yield(a + b)
  print("yielded:", x)
  return "done"
end)

print(coroutine.resume(co, 3, 4))  -- true 7 (yielded value)
print(coroutine.resume(co, "hi"))  -- true done (return value)
```

## coroutine.yield

```lua
coroutine.yield(value)  -- pause و value را برمی‌گرداند
coroutine.yield()       -- بدون مقدار
```

## coroutine.status

```lua
print(coroutine.status(co))
-- suspended: ایجاد شده ولی هنوز resume نشده یا yield کرده
-- running: در حال اجرا
-- normal: resume کرده ولی yield نکرده (نادر)
-- dead: تمام شده
```

## Coroutine به‌عنوان Generator

```lua
local function gen(n)
  return coroutine.create(function()
    for i = 1, n do
      coroutine.yield(i)
    end
  end)
end

local g = gen(5)
for i = 1, 5 do
  local _, v = coroutine.resume(g)
  print(v)
end
```

## کد این جلسه

`code/main.lua` coroutine basics را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
