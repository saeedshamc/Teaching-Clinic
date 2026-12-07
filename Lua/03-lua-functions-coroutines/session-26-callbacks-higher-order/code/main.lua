-- جلسه ۲۶ — Callbacks و Higher-Order Functions

print("=== Callback pattern ===")
local function process(data, callback)
  local result = data * 2
  callback(result)
end
process(5, function(x) print("Result:", x) end)

print("\n=== Higher-order: map ===")
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end
local nums = {1, 2, 3, 4, 5}
print(table.concat(map(nums, function(x) return x * 2 end), ", "))

print("\n=== Higher-order: filter ===")
local function filter(t, f)
  local r = {}
  for _, v in ipairs(t) do
    if f(v) then table.insert(r, v) end
  end
  return r
end
print(table.concat(filter(nums, function(x) return x % 2 == 0 end), ", "))

print("\n=== Composition ===")
local function compose(f, g)
  return function(x) return f(g(x)) end
end
local add10 = function(x) return x + 10 end
local square = function(x) return x * x end
local f = compose(square, add10)
print("compose:", f(5))  -- square(add10(5)) = 225

print("\n=== Pipe ===")
local function pipe(...)
  local funcs = {...}
  return function(x)
    for _, f in ipairs(funcs) do x = f(x) end
    return x
  end
end
local double = function(x) return x * 2 end
local f2 = pipe(add10, double, square)
print("pipe:", f2(5))  -- 1600

print("\n=== Partial application ===")
local function power(base)
  return function(exp) return base ^ exp end
end
local square2 = power(2)
local cube2 = power(3)
print("2^10:", square2(10))
print("3^5:", cube2(5))

print("\n=== Event emitter ===")
local EventEmitter = {}
EventEmitter.__index = EventEmitter
function EventEmitter.new()
  return setmetatable({handlers = {}}, EventEmitter)
end
function EventEmitter:on(event, cb)
  self.handlers[event] = self.handlers[event] or {}
  table.insert(self.handlers[event], cb)
end
function EventEmitter:emit(event, ...)
  for _, cb in ipairs(self.handlers[event] or {}) do cb(...) end
end

local emitter = EventEmitter.new()
emitter:on("click", function(x) print("click1:", x) end)
emitter:on("click", function(x) print("click2:", x) end)
emitter:emit("click", 42)
