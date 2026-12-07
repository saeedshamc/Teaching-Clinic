local PluginManager = {}
PluginManager.__index = PluginManager

function PluginManager.new()
  return setmetatable({_plugins = {}}, PluginManager)
end

function PluginManager:register(plugin)
  table.insert(self._plugins, plugin)
end

function PluginManager:init()
  for _, p in ipairs(self._plugins) do
    if p.init then p:init() end
  end
end

function PluginManager:update(dt)
  for _, p in ipairs(self._plugins) do
    if p.update then p:update(dt) end
  end
end

function PluginManager:destroy()
  for _, p in ipairs(self._plugins) do
    if p.destroy then p:destroy() end
  end
end

-- نمونه pluginها
local LoggerPlugin = {}
LoggerPlugin.__index = LoggerPlugin
function LoggerPlugin.new() return setmetatable({_count = 0}, LoggerPlugin) end
function LoggerPlugin:init() print("Logger initialized") end
function LoggerPlugin:update(dt) self._count = self._count + 1 end
function LoggerPlugin:destroy() print("Logger destroyed, updates:", self._count) end

local PhysicsPlugin = {}
PhysicsPlugin.__index = PhysicsPlugin
function PhysicsPlugin.new() return setmetatable({_objects = {}}, PhysicsPlugin) end
function PhysicsPlugin:init() print("Physics initialized") end
function PhysicsPlugin:update(dt)
  for _, obj in ipairs(self._objects) do
    obj.x = obj.x + obj.vx * dt
  end
end
function PhysicsPlugin:destroy() print("Physics destroyed") end

-- تست
local pm = PluginManager.new()
pm:register(LoggerPlugin.new())
pm:register(PhysicsPlugin.new())
pm:init()
pm:update(0.016)
pm:update(0.016)
pm:update(0.016)
pm:destroy()
print("DONE")
