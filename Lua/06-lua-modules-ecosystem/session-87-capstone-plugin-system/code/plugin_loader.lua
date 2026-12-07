-- plugin_loader.lua — Plugin Loader
local PluginLoader = {}
PluginLoader.__index = PluginLoader

function PluginLoader.new()
  return setmetatable({
    plugins = {},      -- registered plugins
    loaded = {},       -- loaded plugins (sorted by deps)
    app = {},          -- shared app context
    enabled = {},      -- enabled plugin names
  }, PluginLoader)
end

function PluginLoader:registerPlugin(plugin)
  if not plugin.name then
    error("plugin must have a name")
  end
  self.plugins[plugin.name] = plugin
end

function PluginLoader:registerFromFile(path)
  local chunk, err = loadfile(path)
  if not chunk then
    print("failed to load " .. path .. ": " .. tostring(err))
    return false
  end
  local plugin = chunk()
  if type(plugin) == "table" and plugin.name then
    self:registerPlugin(plugin)
    return true
  end
  print("invalid plugin in " .. path)
  return false
end

function PluginLoader:registerFromDirectory(dir)
  -- در real از lfs برای list کردن فایل‌ها استفاده می‌شود
  -- اینجا نمونه‌ای ساده:
  print("scanning " .. dir .. " for plugins...")
end

function PluginLoader:resolveDependencies(plugin, visited)
  visited = visited or {}
  if visited[plugin.name] then return end
  visited[plugin.name] = true
  
  for _, depName in ipairs(plugin.dependencies or {}) do
    local dep = self.plugins[depName]
    if dep then
      self:resolveDependencies(dep, visited)
      table.insert(self.loaded, dep)
    else
      print("warning: plugin " .. plugin.name .. " depends on missing " .. depName)
    end
  end
  
  table.insert(self.loaded, plugin)
end

function PluginLoader:loadAll()
  self.loaded = {}
  local visited = {}
  
  -- load در ترتیب alphabetical برای deterministic
  local names = {}
  for name in pairs(self.plugins) do table.insert(names, name) end
  table.sort(names)
  
  for _, name in ipairs(names) do
    self:resolveDependencies(self.plugins[name], visited)
  end
  
  -- dedupe (dependency ممکن است چند بار اضافه شود)
  local seen = {}
  local deduped = {}
  for _, p in ipairs(self.loaded) do
    if not seen[p.name] then
      seen[p.name] = true
      table.insert(deduped, p)
    end
  end
  self.loaded = deduped
  
  -- init همه
  local initialized = {}
  for _, plugin in ipairs(self.loaded) do
    if not initialized[plugin.name] then
      if plugin.init then
        local ok, err = pcall(plugin.init, self.app)
        if ok then
          print("loaded: " .. plugin.name .. " v" .. (plugin.version or "?"))
          initialized[plugin.name] = true
        else
          print("failed to init " .. plugin.name .. ": " .. tostring(err))
        end
      else
        initialized[plugin.name] = true
      end
    end
  end
end

function PluginLoader:load(name)
  local plugin = self.plugins[name]
  if not plugin then
    print("plugin not found: " .. name)
    return false
  end
  if plugin.init then
    local ok, err = pcall(plugin.init, self.app)
    if ok then
      table.insert(self.loaded, plugin)
      return true
    end
    print("init failed: " .. tostring(err))
  end
  return false
end

function PluginLoader:unload(name)
  for i, plugin in ipairs(self.loaded) do
    if plugin.name == name then
      if plugin.shutdown then
        pcall(plugin.shutdown, self.app)
      end
      table.remove(self.loaded, i)
      return true
    end
  end
  return false
end

function PluginLoader:update(dt)
  for _, plugin in ipairs(self.loaded) do
    if plugin.update then
      pcall(plugin.update, self.app, dt)
    end
  end
end

function PluginLoader:shutdown()
  -- shutdown در reverse order
  for i = #self.loaded, 1, -1 do
    local plugin = self.loaded[i]
    if plugin.shutdown then
      pcall(plugin.shutdown, self.app)
    end
  end
  self.loaded = {}
end

function PluginLoader:enable(name)
  self.enabled[name] = true
end

function PluginLoader:disable(name)
  self.enabled[name] = false
end

function PluginLoader:isEnabled(name)
  return self.enabled[name] ~= false
end

return PluginLoader
