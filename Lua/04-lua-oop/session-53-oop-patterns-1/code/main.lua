-- جلسه ۵۳ — OO Patterns: Factory, Singleton, Observer

print("=== Factory ===")
local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name=name}, Animal) end
function Animal:speak() return "..." end

local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable({name=name}, Dog) end
function Dog:speak() return "Woof!" end

local Cat = setmetatable({}, {__index = Animal})
Cat.__index = Cat
function Cat.new(name) return setmetatable({name=name}, Cat) end
function Cat:speak() return "Meow!" end

local function createAnimal(type, name)
  if type == "dog" then return Dog.new(name)
  elseif type == "cat" then return Cat.new(name)
  else return Animal.new(name) end
end

for _, t in ipairs({"dog", "cat", "unknown"}) do
  local a = createAnimal(t, "Test")
  print(t, "->", a:speak())
end

print("\n=== Singleton ===")
local Database = {}
Database.__index = Database
local _instance = nil
function Database.getInstance()
  if not _instance then
    _instance = setmetatable({_connected = false}, Database)
  end
  return _instance
end
function Database:connect()
  self._connected = true
  return "connected"
end
function Database:query(sql)
  if not self._connected then return nil, "not connected" end
  return "result of: " .. sql
end

local db1 = Database.getInstance()
local db2 = Database.getInstance()
print("same instance:", db1 == db2)
db1:connect()
print("query:", db1:query("SELECT * FROM users"))
print("db2 query:", db2:query("SELECT 1"))

print("\n=== Observer ===")
local EventEmitter = {}
EventEmitter.__index = EventEmitter
function EventEmitter.new()
  return setmetatable({_listeners = {}}, EventEmitter)
end
function EventEmitter:on(event, fn)
  self._listeners[event] = self._listeners[event] or {}
  table.insert(self._listeners[event], fn)
end
function EventEmitter:off(event, fn)
  local listeners = self._listeners[event]
  if listeners then
    for i, f in ipairs(listeners) do
      if f == fn then table.remove(listeners, i); break end
    end
  end
end
function EventEmitter:emit(event, ...)
  for _, fn in ipairs(self._listeners[event] or {}) do
    fn(...)
  end
end

local bus = EventEmitter.new()
bus:on("user:login", function(user) print("login:", user) end)
bus:on("user:login", function(user) print("audit:", user) end)
bus:on("order:created", function(id) print("order created:", id) end)

bus:emit("user:login", "Ali")
bus:emit("user:login", "Sara")
bus:emit("order:created", 123)

print("\n=== Observer با state ===")
local WeatherStation = {}
WeatherStation.__index = WeatherStation
function WeatherStation.new()
  local self = setmetatable({_temp = 20, _emitter = EventEmitter.new()}, {
    __index = WeatherStation
  })
  return self
end
function WeatherStation:onTempChange(fn) self._emitter:on("temp", fn) end
function WeatherStation:setTemp(t)
  self._temp = t
  self._emitter:emit("temp", t)
end
function WeatherStation:getTemp() return self._temp end

local ws = WeatherStation.new()
ws:onTempChange(function(t) print("temp changed to:", t) end)
ws:setTemp(25)
ws:setTemp(30)
ws:setTemp(22)

print("\nSESSION53-OK")
