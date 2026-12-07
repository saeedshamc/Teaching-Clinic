-- پروژهٔ جلسه ۵۳ — Event Bus + Service Locator
local EventBus = {}
EventBus.__index = EventBus
function EventBus.new()
  return setmetatable({_listeners = {}}, EventBus)
end
function EventBus:on(event, fn)
  self._listeners[event] = self._listeners[event] or {}
  table.insert(self._listeners[event], fn)
end
function EventBus:emit(event, ...)
  for _, fn in ipairs(self._listeners[event] or {}) do fn(...) end
end

local ServiceLocator = {}
ServiceLocator.__index = ServiceLocator
function ServiceLocator.new(bus)
  return setmetatable({_services = {}, _bus = bus}, ServiceLocator)
end
function ServiceLocator:register(name, service)
  self._services[name] = service
  self._bus:emit("service:registered", name)
end
function ServiceLocator:get(name)
  return self._services[name]
end
function ServiceLocator:has(name) return self._services[name] ~= nil end

-- نمونه services
local Database = {}
Database.__index = Database
function Database.new(bus)
  return setmetatable({_bus = bus, _data = {}}, Database)
end
function Database:save(key, value)
  self._data[key] = value
  self._bus:emit("db:saved", key)
end
function Database:get(key) return self._data[key] end

local Cache = {}
Cache.__index = Cache
function Cache.new(bus)
  return setmetatable({_bus = bus, _store = {}}, Cache)
end
function Cache:get(key)
  self._bus:emit("cache:get", key)
  return self._store[key]
end
function Cache:set(key, value)
  self._store[key] = value
  self._bus:emit("cache:set", key)
end

-- تست
local bus = EventBus.new()
bus:on("service:registered", function(name) print("service registered:", name) end)
bus:on("db:saved", function(key) print("db saved:", key) end)
bus:on("cache:set", function(key) print("cache set:", key) end)

local sl = ServiceLocator.new(bus)
local db = Database.new(bus)
local cache = Cache.new(bus)

sl:register("db", db)
sl:register("cache", cache)

db:save("user:1", "Ali")
cache:set("user:1", "Ali")
print("db get:", db:get("user:1"))
print("cache get:", cache:get("user:1"))
print("sl has db:", sl:has("db"))
print("DONE")
