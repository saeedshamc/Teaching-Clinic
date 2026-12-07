# جلسه ۳۳ — Capstone: Generator و Parser با Coroutine

## اهداف یادگیری
- ترکیب coroutine، iterator، string functions
- generator برای lazy evaluation
- tokenizer/parser ساده
- coroutine برای state machine

## پیش‌نیازها
- جلسه‌های ۱–۳۲

## Generator — تولید تنبل مقادیر

```lua
local function range(start, stop, step)
  return coroutine.wrap(function()
    for i = start, stop, step do
      coroutine.yield(i)
    end
  end)
end

for i in range(1, 10, 2) do
  print(i)  -- 1 3 5 7 9
end
```

## Tokenizer با Coroutine

```lua
local function tokenize(input)
  return coroutine.wrap(function()
    for token in input:gmatch("%S+") do
      coroutine.yield(token)
    end
  end)
end

for token in tokenize("hello world lua") do
  print(token)
end
```

## Parser ساده

```lua
local function parse(tokens)
  local pos = 0
  return coroutine.wrap(function()
    while true do
      pos = pos + 1
      local token = tokens[pos]
      if not token then break end
      -- parse logic
      coroutine.yield({type = "token", value = token})
    end
  end)
end
```

## State Machine با Coroutine

```lua
local function stateMachine()
  return coroutine.wrap(function()
    local state = "idle"
    while true do
      if state == "idle" then
        coroutine.yield({state = "idle"})
        state = "running"
      elseif state == "running" then
        coroutine.yield({state = "running"})
        state = "done"
      else
        coroutine.yield({state = "done"})
        break
      end
    end
  end)
end
```

## کد این جلسه

`code/main.lua` generator و parser را نشان می‌دهد.
`project/solution/expression_parser.lua` parser کامل است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
