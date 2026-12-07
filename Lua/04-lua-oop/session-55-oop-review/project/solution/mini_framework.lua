-- پروژهٔ جلسه ۵۵ — Mini Framework با Best Practices
local Container = {}
Container.__index = Container
function Container.new()
  return setmetatable({_services = {}, _singletons = {}, _instances = {}}, Container)
end
function Container:register(name, factory, singleton)
  if singleton then
    self._singletons[name] = factory
  else
    self._services[name] = factory
  end
end
function Container:get(name)
  if self._singletons[name] then
    if not self._instances[name] then
      self._instances[name] = self._singletons[name]()
    end
    return self._instances[name]
  end
  return self._services[name]()
end

local EventBus = {}
EventBus.__index = EventBus
function EventBus.new() return setmetatable({_listeners = {}}, EventBus) end
function EventBus:on(event, fn)
  self._listeners[event] = self._listeners[event] or {}
  table.insert(self._listeners[event], fn)
end
function EventBus:emit(event, ...)
  for _, fn in ipairs(self._listeners[event] or {}) do fn(...) end
end

local Plugin = {}
Plugin.__index = Plugin
function Plugin.new(name) return setmetatable({name=name, enabled=true}, Plugin) end
function Plugin:init(container) end
function Plugin:update(dt) end
function Plugin:destroy() end

local App = {}
App.__index = App
function App.new(container)
  return setmetatable({
    container = container,
    plugins = {},
    bus = container:get("bus"),
    running = false,
  }, App)
end
function App:use(plugin)
  plugin:init(self.container)
  table.insert(self.plugins, plugin)
  self.bus:emit("plugin:registered", plugin.name)
end
function App:start()
  self.running = true
  self.bus:emit("app:start")
  print("app started")
end
function App:update(dt)
  for _, p in ipairs(self.plugins) do
    if p.enabled then p:update(dt) end
  end
  self.bus:emit("app:update", dt)
end
function App:stop()
  self.running = false
  for _, p in ipairs(self.plugins) do p:destroy() end
  self.bus:emit("app:stop")
  print("app stopped")
end

-- تست
local container = Container.new()
container:register("bus", function() return EventBus.new() end, true)

local app = App.new(container)
app.bus:on("app:start", function() print("hook: start") end)
app.bus:on("plugin:registered", function(name) print("hook: plugin", name) end)

local LoggerPlugin = Plugin.new("logger")
LoggerPlugin.init = function(self, c) print("[logger] init") end
LoggerPlugin.update = function(self, dt) end
LoggerPlugin.destroy = function(self) print("[logger] destroy") end

app:use(LoggerPlugin)
app:start()
app:update(0.016)
app:stop()
print("DONE")
