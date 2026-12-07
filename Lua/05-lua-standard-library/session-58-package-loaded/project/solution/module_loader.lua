-- پروژهٔ جلسه ۵۸ — Module Loader
local Loader = {}
Loader.__index = Loader

function Loader.new()
  return setmetatable({_virtual = {}, _deps = {}}, Loader)
end

function Loader:registerVirtual(name, module)
  self._virtual[name] = module
end

function Loader:trackDependencies(name, deps)
  self._deps[name] = deps
end

function Loader:reload(name)
  package.loaded[name] = nil
  return require(name)
end

function Loader:reloadAll()
  for name in pairs(package.loaded) do
    if not package.preload[name] then
      package.loaded[name] = nil
    end
  end
end

function Loader:install()
  local self_ref = self
  table.insert(package.searchers, 1, function(name)
    if self_ref._virtual[name] then
      return function() return self_ref._virtual[name] end
    end
  end)
end

-- تست
local loader = Loader.new()
loader:registerVirtual("config", {debug=true, version="1.0"})
loader:install()

local config = require("config")
print("config.debug:", config.debug)
print("config.version:", config.version)

print("virtual in loaded:", package.loaded["config"] ~= nil)
print("DONE")
