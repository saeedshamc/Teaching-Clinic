-- جلسه ۵۴ — OO Patterns: Strategy, Decorator, Adapter

print("=== Strategy ===")
local SortStrategies = {
  byName = function(a, b) return a.name < b.name end,
  byAge = function(a, b) return a.age < b.age end,
  byDate = function(a, b) return a.date < b.date end,
}

local function sortWith(strategy, data)
  local copy = {}
  for i, v in ipairs(data) do copy[i] = v end
  table.sort(copy, strategy)
  return copy
end

local users = {
  {name="Sara", age=25, date="2024-01-01"},
  {name="Ali", age=30, date="2024-01-03"},
  {name="Reza", age=20, date="2024-01-02"},
}

for name, strategy in pairs(SortStrategies) do
  print("sorted by", name)
  for _, u in ipairs(sortWith(strategy, users)) do
    print(" ", u.name, u.age, u.date)
  end
end

print("\n=== Strategy با class ===")
local PaymentProcessor = {}
PaymentProcessor.__index = PaymentProcessor
function PaymentProcessor.new(strategy)
  return setmetatable({strategy=strategy}, PaymentProcessor)
end
function PaymentProcessor:pay(amount)
  return self.strategy(amount)
end

local strategies = {
  credit = function(amount) return "credit card: $" .. amount end,
  paypal = function(amount) return "paypal: $" .. amount end,
  crypto = function(amount) return "crypto: " .. amount .. " BTC" end,
}

for name, s in pairs(strategies) do
  local pp = PaymentProcessor.new(s)
  print(name, "->", pp:pay(100))
end

print("\n=== Decorator ===")
local function withLogging(fn, name)
  return function(...)
    print("[" .. name .. "] called")
    local result = fn(...)
    print("[" .. name .. "] returned")
    return result
  end
end

local function withTiming(fn)
  return function(...)
    local start = os.clock()
    local result = fn(...)
    local elapsed = os.clock() - start
    print("  took", string.format("%.4f", elapsed), "seconds")
    return result
  end
end

local function add(a, b) return a + b end
local decorated = withTiming(withLogging(add, "add"))
print("result:", decorated(2, 3))

print("\n=== Decorator با class ===")
local Component = {}
Component.__index = Component
function Component.new(data) return setmetatable({data=data}, Component) end
function Component:render() return tostring(self.data) end

local BoldDecorator = setmetatable({}, {__index = Component})
BoldDecorator.__index = BoldDecorator
function BoldDecorator.new(component)
  return setmetatable({component=component}, BoldDecorator)
end
function BoldDecorator:render() return "**" .. self.component:render() .. "**" end

local ItalicDecorator = setmetatable({}, {__index = Component})
ItalicDecorator.__index = ItalicDecorator
function ItalicDecorator.new(component)
  return setmetatable({component=component}, ItalicDecorator)
end
function ItalicDecorator:render() return "*" .. self.component:render() .. "*" end

local text = Component.new("hello")
local bold = BoldDecorator.new(text)
local italic = ItalicDecorator.new(bold)
print("decorated:", italic:render())

print("\n=== Adapter ===")
local OldAPI = {
  oldMethod = function(x) return x * 2 end,
  legacyCall = function(a, b) return a + b end,
}

local function adaptOldAPI(old)
  return {
    double = function(x) return old.oldMethod(x) end,
    add = function(a, b) return old.legacyCall(a, b) end,
    modern = function(x, y) return old.oldMethod(x) + old.legacyCall(x, y) end,
  }
end

local newAPI = adaptOldAPI(OldAPI)
print("newAPI.double(5):", newAPI.double(5))
print("newAPI.add(2,3):", newAPI.add(2, 3))
print("newAPI.modern(4,1):", newAPI.modern(4, 1))

print("\n=== Adapter با class ===")
local LegacyPrinter = {}
function LegacyPrinter.printText(text) print("[legacy] " .. text) end

local ModernPrinter = {}
ModernPrinter.__index = ModernPrinter
function ModernPrinter.new(legacy) return setmetatable({legacy=legacy}, ModernPrinter) end
function ModernPrinter:print(text)
  self.legacy.printText("[modern] " .. text)
end
function ModernPrinter:printFormatted(fmt, ...)
  self:print(string.format(fmt, ...))
end

local mp = ModernPrinter.new(LegacyPrinter)
mp:print("hello")
mp:printFormatted("%s %d", "world", 42)

print("\nSESSION54-OK")
