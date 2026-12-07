-- جلسه ۳۹ — __call

print("=== basic __call ===")
local callable = setmetatable({}, {
  __call = function(self, ...)
    print("called with:", ...)
    return "result"
  end
})
print("callable(1,2,3):", callable(1, 2, 3))

print("\n=== stateful callable ===")
local function makeCounter()
  local count = 0
  return setmetatable({}, {
    __call = function()
      count = count + 1
      return count
    end
  })
end
local c1 = makeCounter()
local c2 = makeCounter()
print("c1:", c1(), c1(), c1())
print("c2:", c2(), c2())

print("\n=== callable object با state ===")
local Adder = {}
Adder.__index = Adder
function Adder.new(base)
  return setmetatable({_base = base or 0}, Adder)
end
Adder.__call = function(self, x)
  return self._base + x
end
function Adder:add(x) self._base = self._base + x; return self end

local a1 = Adder.new(10)
local a2 = a1:add(5)
print("a1(3):", a1(3))   -- 15+3 = 18
print("a2(3):", a2(3))   -- same object

print("\n=== callable table با method ===")
local Logger = {}
Logger.__index = Logger
function Logger.new(name)
  return setmetatable({_name = name, _logs = {}}, Logger)
end
function Logger:log(msg)
  table.insert(self._logs, msg)
  print("[" .. self._name .. "]", msg)
end
function Logger:getLogs() return self._logs end
Logger.__call = function(self, msg)
  self:log(msg)
end

local log = Logger.new("app")
log("hello")
log("world")
log:log("direct")
print("logs count:", #log:getLogs())

print("\n=== callable برای callback ===")
local function process(fn, data)
  return fn(data)
end
local doubler = setmetatable({}, {
  __call = function(self, x) return x * 2 end
})
print("process:", process(doubler, 21))

print("\nSESSION39-OK")
