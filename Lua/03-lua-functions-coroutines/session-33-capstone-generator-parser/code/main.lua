-- جلسه ۳۳ — Capstone: Generator و Parser

print("=== Generator: range ===")
local function range(start, stop, step)
  step = step or 1
  return coroutine.wrap(function()
    for i = start, stop, step do
      coroutine.yield(i)
    end
  end)
end
for i in range(1, 10, 2) do
  io.write(i .. " ")
end
print()

print("\n=== Generator: fibonacci ===")
local function fib()
  return coroutine.wrap(function()
    local a, b = 0, 1
    while true do
      coroutine.yield(a)
      a, b = b, a + b
    end
  end)
end
for i in fib() do
  if i > 100 then break end
  io.write(i .. " ")
end
print()

print("\n=== Tokenizer ===")
local function tokenize(input)
  return coroutine.wrap(function()
    for token in input:gmatch("%S+") do
      coroutine.yield(token)
    end
  end)
end
for token in tokenize("hello world lua 2024") do
  print(token)
end

print("\n=== Parser: arithmetic ===")
local function parse(expr)
  local tokens = {}
  local i, n = 1, #expr
  while i <= n do
    local ch = expr:sub(i, i)
    if ch:match("%s") then i = i + 1
    elseif ch:match("%d") then
      local j = i
      while j <= n and expr:sub(j, j):match("%d") do j = j + 1 end
      table.insert(tokens, expr:sub(i, j - 1))
      i = j
    else
      table.insert(tokens, ch)
      i = i + 1
    end
  end
  
  return coroutine.wrap(function()
    local pos = 1
    while pos <= #tokens do
      local token = tokens[pos]
      if token:match("%d+") then
        coroutine.yield({type = "number", value = tonumber(token)})
      else
        coroutine.yield({type = "operator", value = token})
      end
      pos = pos + 1
    end
  end)
end

for node in parse("1 + 2 * 3") do
  print(node.type, node.value)
end

print("\n=== State machine ===")
local function stateMachine()
  return coroutine.wrap(function()
    local state = "idle"
    while true do
      if state == "idle" then
        coroutine.yield({state = "idle", action = "wait"})
        state = "running"
      elseif state == "running" then
        coroutine.yield({state = "running", action = "process"})
        state = "done"
      else
        coroutine.yield({state = "done", action = "finish"})
        break
      end
    end
  end)
end

for state in stateMachine() do
  print(state.state, state.action)
end
