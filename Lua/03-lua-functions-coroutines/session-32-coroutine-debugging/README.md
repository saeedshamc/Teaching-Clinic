# جلسه ۳۲ — Debug کردن Coroutineها

## اهداف یادگیری
- debug traceback در coroutine
- `coroutine.status` برای monitoring
- error handling و logging
- debug.sethook برای coroutine tracing
- common pitfalls

## پیش‌نیازها
- جلسه‌های ۱–۳۱

## Debug Traceback

```lua
local co = coroutine.create(function()
  local function level1()
    local function level2()
      error("deep error")
    end
    level2()
  end
  level1()
end)

local ok, err = coroutine.resume(co)
print(err)
-- شامل stack trace با نام coroutine
```

## coroutine.status برای Debug

```lua
local co = coroutine.create(function()
  print("status inside:", coroutine.status(co))  -- running
  coroutine.yield()
end)
print("before:", coroutine.status(co))  -- suspended
coroutine.resume(co)
print("after yield:", coroutine.status(co))  -- suspended
coroutine.resume(co)
print("after done:", coroutine.status(co))  -- dead
```

## Logging در Coroutine

```lua
local function logCoroutine(co, msg)
  print(string.format("[coroutine %s] %s", tostring(co), msg))
end

local co = coroutine.create(function()
  logCoroutine(co, "start")
  coroutine.yield()
  logCoroutine(co, "end")
end)
```

## debug.sethook برای tracing

```lua
local function trace(event, line)
  local co = coroutine.running()
  print(string.format("%s:%d %s in %s", 
    debug.getinfo(2, "S").short_src, line, event, tostring(co)))
end

debug.sethook(trace, "l")  -- line events

local co = coroutine.create(function()
  for i = 1, 3 do
    coroutine.yield(i)
  end
end)

for i = 1, 3 do
  coroutine.resume(co)
end

debug.sethook()  -- disable
```

## Common Pitfalls

1. **Resume dead coroutine**: `coroutine.resume` روی dead coroutine false برمی‌گرداند
2. **Yield outside coroutine**: `coroutine.yield` در main thread error می‌دهد
3. **Forgetting to resume**: coroutine ایجاد شده ولی resume نشده → suspended می‌ماند
4. **Infinite yield loop**: yield بدون resume → hang

## کد این جلسه

`code/main.lua` debug coroutine را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
