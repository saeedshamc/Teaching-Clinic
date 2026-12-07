# جلسه ۲۶ — Callbacks و Higher-Order Functions

## اهداف یادگیری
- callback pattern
- higher-order functions
- function composition
- partial application
- event-driven programming با callbacks

## پیش‌نیازها
- جلسه‌های ۱–۲۵

## Callback Pattern

```lua
local function process(data, callback)
  -- process data
  local result = data * 2
  callback(result)  -- call callback
end

process(5, function(x)
  print("Result:", x)  -- 10
end)
```

## Higher-Order Functions

```lua
local function map(t, f)
  local result = {}
  for i, v in ipairs(t) do
    result[i] = f(v)
  end
  return result
end

local function filter(t, f)
  local result = {}
  for _, v in ipairs(t) do
    if f(v) then table.insert(result, v) end
  end
  return result
end

local nums = {1, 2, 3, 4, 5}
print(table.concat(map(nums, function(x) return x * 2 end), ", "))
print(table.concat(filter(nums, function(x) return x % 2 == 0 end), ", "))
```

## Function Composition

```lua
local function compose(f, g)
  return function(x) return f(g(x)) end
end

local function pipe(...)
  local funcs = {...}
  return function(x)
    for _, f in ipairs(funcs) do
      x = f(x)
    end
    return x
  end
end

local add10 = function(x) return x + 10 end
local double = function(x) return x * 2 end
local square = function(x) return x * x end

local f1 = compose(square, add10)  -- square(add10(x))
print(f1(5))  -- 225

local f2 = pipe(add10, double, square)
print(f2(5))  -- square(double(add10(5))) = 1600
```

## Partial Application

```lua
local function power(base)
  return function(exp)
    return base ^ exp
  end
end

local square = power(2)
local cube = power(3)
print(square(10))  -- 1024
print(cube(5))     -- 243
```

## Event-Driven با Callbacks

```lua
local EventEmitter = {}
EventEmitter.__index = EventEmitter

function EventEmitter.new()
  return setmetatable({handlers = {}}, EventEmitter)
end

function EventEmitter:on(event, callback)
  self.handlers[event] = self.handlers[event] or {}
  table.insert(self.handlers[event], callback)
end

function EventEmitter:emit(event, ...)
  for _, cb in ipairs(self.handlers[event] or {}) do
    cb(...)
  end
end

local emitter = EventEmitter.new()
emitter:on("click", function(x) print("clicked:", x) end)
emitter:on("click", function(x) print("clicked2:", x) end)
emitter:emit("click", 42)
```

## کد این جلسه

`code/main.lua` callbacks و higher-order functions را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
