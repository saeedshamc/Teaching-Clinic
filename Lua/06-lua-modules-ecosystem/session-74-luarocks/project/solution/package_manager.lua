-- package_manager.lua — Package Manager Tool
local PkgManager = {}
PkgManager.__index = PkgManager

function PkgManager.new()
  return setmetatable({
    installed = {},
    lockfile = {},
  }, PkgManager)
end

function PkgManager:list()
  print("Installed packages:")
  for name, version in pairs(self.installed) do
    print(string.format("  %-20s %s", name, version))
  end
end

function PkgManager:install(name, version)
  version = version or "latest"
  self.installed[name] = version
  self.lockfile[name] = version
  print("installed " .. name .. " " .. version)
end

function PkgManager:remove(name)
  if self.installed[name] then
    self.installed[name] = nil
    self.lockfile[name] = nil
    print("removed " .. name)
  else
    print(name .. " not installed")
  end
end

function PkgManager:saveLockfile(path)
  local f = io.open(path or "lua.lock", "w")
  if f then
    for name, version in pairs(self.lockfile) do
      f:write(name .. " " .. version .. "\n")
    end
    f:close()
  end
end

function PkgManager:loadLockfile(path)
  local f = io.open(path or "lua.lock", "r")
  if f then
    for line in f:lines() do
      local name, version = line:match("^(%S+)%s+(%S+)$")
      if name then self.installed[name] = version end
    end
    f:close()
  end
end

return PkgManager
