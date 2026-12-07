# جلسه ۳۴ — Capstone: Async File Processor با Coroutine

## اهداف یادگیری
- coroutine برای async file processing
- producer/consumer برای file I/O
- pipeline برای data processing
- error handling در async context

## پیش‌نیازها
- جلسه‌های ۱–۳۳

## Async File Processor

```lua
local function readLines(filename)
  return coroutine.wrap(function()
    for line in io.lines(filename) do
      coroutine.yield(line)
    end
  end)
end

for line in readLines("data.txt") do
  print(line)
end
```

## Pipeline Processing

```lua
local function pipeline(stages)
  local channels = {}
  for i = 1, #stages do
    channels[i] = makeChannel()
  end
  
  local cos = {}
  for i, stage in ipairs(stages) do
    cos[i] = coroutine.create(function()
      while true do
        local input = channels[i].receive()
        if input == nil then break end
        local output = stage(input)
        if channels[i+1] then
          channels[i+1].send(output)
        end
      end
    end)
  end
  
  return channels, cos
end
```

## کد این جلسه

`code/main.lua` async file processor را نشان می‌دهد.
`project/solution/file_processor.lua` کامل است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
