-- app_config.lua — Application Config System
local Config = require("config")

local AppConfig = {}
AppConfig.__index = AppConfig

function AppConfig.new(env)
  local self = setmetatable({
    env = env or "dev",
    configs = {},
    _merged = {},
  }, AppConfig)
  return self
end

function AppConfig:loadFile(path)
  local cfg = Config.new()
  local ok, err = cfg:parseFile(path)
  if not ok then return nil, err end
  table.insert(self.configs, {env=self.env, cfg=cfg})
  return self
end

function AppConfig:loadString(name, text)
  local cfg = Config.new()
  cfg:parse(text)
  self.configs[#self.configs + 1] = {env=name, cfg=cfg}
  return self
end

function AppConfig:merge()
  self._merged = {}
  for _, entry in ipairs(self.configs) do
    for k, v in pairs(entry.cfg._data) do
      self._merged[k] = v
    end
  end
  return self
end

function AppConfig:get(key, default)
  return self._merged[key] or default
end

function AppConfig:section(section)
  local result = {}
  local prefix = section .. "."
  for k, v in pairs(self._merged) do
    if k:sub(1, #prefix) == prefix then
      result[k:sub(#prefix + 1)] = v
    end
  end
  return result
end

function AppConfig:validate()
  local errors = {}
  -- required fields
  local required = {"app.name", "server.port", "database.host"}
  for _, key in ipairs(required) do
    if self:get(key) == nil then
      table.insert(errors, "missing: " .. key)
    end
  end
  -- type checks
  local port = self:get("server.port")
  if port and type(port) ~= "number" then
    table.insert(errors, "server.port must be number")
  end
  return #errors == 0, errors
end

return AppConfig
