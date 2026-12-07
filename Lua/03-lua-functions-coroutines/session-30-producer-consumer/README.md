# جلسه ۳۰ — Producer/Consumer با Coroutine

## اهداف یادگیری
- producer/consumer pattern
- coroutine برای async communication
- channel-like pattern
- scheduler ساده با coroutine

## پیش‌نیازها
- جلسه‌های ۱–۲۹

## Producer/Consumer Pattern

```lua
local function producer(co)
  for i = 1, 5 do
    print("producing:", i)
    coroutine.yield(i)
  end
end

local function consumer(co)
  while true do
    local _, item = coroutine.resume(co)
    if not item then break end
    print("consuming:", item * 2)
  end
end

local co = coroutine.create(producer)
consumer(co)
```

## Channel Pattern

```lua
local function channel()
  local queue = {}
  local waiting = nil
  
  return {
    send = function(value)
      if waiting then
        local co = waiting
        waiting = nil
        coroutine.resume(co, value)
      else
        table.insert(queue, value)
      end
    end,
    receive = function()
      if #queue > 0 then
        return table.remove(queue, 1)
      else
        local co = coroutine.running()
        waiting = co
        return coroutine.yield()
      end
    end
  }
end
```

## Scheduler ساده

```lua
local tasks = {}

local function addTask(f)
  table.insert(tasks, coroutine.create(f))
end

local function run()
  while #tasks > 0 do
    local co = table.remove(tasks, 1)
    if coroutine.status(co) ~= "dead" then
      coroutine.resume(co)
      if coroutine.status(co) ~= "dead" then
        table.insert(tasks, co)  -- re-queue
      end
    end
  end
end
```

## کد این جلسه

`code/main.lua` producer/consumer را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
