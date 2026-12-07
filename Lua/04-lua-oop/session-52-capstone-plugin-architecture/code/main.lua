-- جلسه ۵۲ — Capstone: Plugin Architecture

local Plugin = {}
Plugin.__index = Plugin
function Plugin.new(name)
  return setmetatable({name=name, enabled=true}, Plugin)
end
function Plugin:init() end
function Plugin:update(dt) end
function Plugin:destroy() end
function Plugin:enable() self.enabled = true end
function Plugin:disable() self.enabled = false end

local LoggerPlugin = setmetatable({}, {__index = Plugin})
LoggerPlugin.__index = LoggerPlugin
function LoggerPlugin.new()
  local p = Plugin.new("logger")
  p.logs = {}
  return setmetatable(p, LoggerPlugin)
end
function LoggerPlugin:init() print("[logger] initialized") end
function LoggerPlugin:log(msg)
  table.insert(self.logs, msg)
  print("[log]", msg)
end
function LoggerPlugin:update(dt) end
function LoggerPlugin:destroy() print("[logger] destroyed,", #self.logs, "logs") end

local MetricsPlugin = setmetatable({}, {__index = Plugin})
MetricsPlugin.__index = MetricsPlugin
function MetricsPlugin.new()
  local p = Plugin.new("metrics")
  p.counters = {}
  return setmetatable(p, MetricsPlugin)
end
function MetricsPlugin:init() print("[metrics] initialized") end
function MetricsPlugin:increment(key)
  self.counters[key] = (self.counters[key] or 0) + 1
end
function MetricsPlugin:get(key) return self.counters[key] or 0 end
function MetricsPlugin:update(dt) end
function MetricsPlugin:destroy() print("[metrics] destroyed") end

local CachePlugin = setmetatable({}, {__index = Plugin})
CachePlugin.__index = CachePlugin
function CachePlugin.new()
  local p = Plugin.new("cache")
  p.store = {}
  return setmetatable(p, CachePlugin)
end
function CachePlugin:init() print("[cache] initialized") end
function CachePlugin:set(key, value) self.store[key] = value end
function CachePlugin:get(key) return self.store[key] end
function CachePlugin:update(dt) end
function CachePlugin:destroy() print("[cache] destroyed") end

local HookSystem = {}
HookSystem.__index = HookSystem
function HookSystem.new()
  return setmetatable({_hooks = {}}, HookSystem)
end
function HookSystem:on(event, fn)
  self._hooks[event] = self._hooks[event] or {}
  table.insert(self._hooks[event], fn)
end
function HookSystem:emit(event, ...)
  local hooks = self._hooks[event]
  if hooks then
    for _, fn in ipairs(hooks) do fn(...) end
  end
end

local PluginManager = {}
PluginManager.__index = PluginManager
function PluginManager.new()
  return setmetatable({
    _plugins = {}, _hooks = HookSystem.new(),
  }, PluginManager)
end
function PluginManager:register(plugin)
  table.insert(self._plugins, plugin)
  self._hooks:emit("plugin:registered", plugin.name)
end
function PluginManager:init()
  for _, p in ipairs(self._plugins) do
    if p.enabled and p.init then p:init() end
  end
  self._hooks:emit("manager:init")
end
function PluginManager:update(dt)
  for _, p in ipairs(self._plugins) do
    if p.enabled and p.update then p:update(dt) end
  end
end
function PluginManager:destroy()
  for _, p in ipairs(self._plugins) do
    if p.destroy then p:destroy() end
  end
  self._hooks:emit("manager:destroy")
end
function PluginManager:get(name)
  for _, p in ipairs(self._plugins) do
    if p.name == name then return p end
  end
end

print("=== plugin system ===")
local pm = PluginManager.new()
pm._hooks:on("plugin:registered", function(name) print("registered:", name) end)
pm._hooks:on("manager:init", function() print("all plugins initialized") end)

pm:register(LoggerPlugin.new())
pm:register(MetricsPlugin.new())
pm:register(CachePlugin.new())

pm:init()

local logger = pm:get("logger")
local metrics = pm:get("metrics")
local cache = pm:get("cache")

logger:log("app started")
metrics:increment("requests")
metrics:increment("requests")
cache:set("user:1", "Ali")

pm:update(0.016)
pm:update(0.016)

print("cache user:1:", cache:get("user:1"))
print("metrics requests:", metrics:get("requests"))

pm:destroy()

print("\nSESSION52-OK")
