# جلسه ۲۹ — coroutine.wrap و Error Propagation

## اهداف یادگیری
- `coroutine.wrap` برای simple iteration
- error propagation در coroutine
- `coroutine.resume` vs `coroutine.wrap`
- debug traceback در coroutine
- coroutine cleanup

## پیش‌نیازها
- جلسه‌های ۱–۲۸

## coroutine.wrap vs resume

```lua
-- resume: returns ok, result
local co = coroutine.create(function()
  coroutine.yield(1)
  return 2
end)
print(coroutine.resume(co))  -- true 1
print(coroutine.resume(co))  -- true 2

-- wrap: returns result directly, errors propagate
local gen = coroutine.wrap(function()
  coroutine.yield(1)
  return 2
end)
print(gen())  -- 1
print(gen())  -- 2
```

## Error در wrap

```lua
local gen = coroutine.wrap(function()
  error("oops")
end)

-- خطا propagate می‌شود!
local ok, err = pcall(gen)
print(ok, err)  -- false, error message
```

## Error در resume

```lua
local co = coroutine.create(function()
  error("oops")
end)

local ok, err = coroutine.resume(co)
print(ok, err)  -- false, error message
```

## Debug traceback

```lua
local co = coroutine.create(function()
  local function inner()
    error("deep error")
  end
  inner()
end)

local ok, err = coroutine.resume(co)
print(err)  -- شامل stack trace
```

## Coroutine cleanup

```lua
local co = coroutine.create(function()
  for i = 1, 100 do
    coroutine.yield(i)
  end
end)

-- abort coroutine
coroutine.close(co)  -- Lua 5.4+
-- یا resume تا dead شود
```

## کد این جلسه

`code/main.lua` wrap و error handling را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
