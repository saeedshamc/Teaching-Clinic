-- config_manager.lua — Config Manager
local JSON = require("json_parser")

local ConfigManager = {}
ConfigManager.__index = ConfigManager

function ConfigManager.new(defaultsPath)
  local self = setmetatable({}, ConfigManager)
  self.config = {}
  self.defaults = {}
  self.path = nil
  
  if defaultsPath then
    self:loadDefaults(defaultsPath)
  end
  return self
end

function ConfigManager:loadDefaults(path)
  local f = io.open(path, "r")
  if f then
    local content = f:read("*a")
    f:close()
    self.defaults = JSON.decode(content) or {}
  end
end

function ConfigManager:load(path)
  local f = io.open(path, "r")
  if not f then return false end
  local content = f:read("*a")
  f:close()
  
  local userConfig = JSON.decode(content)
  if not userConfig then return false end
  
  self.path = path
  self.config = self:merge(self.defaults, userConfig)
  return true
end

function ConfigManager:merge(base, override)
  local result = {}
  for k, v in pairs(base) do result[k] = v end
  for k, v in pairs(override) do
    if type(v) == "table" and type(result[k]) == "table" then
      result[k] = self:merge(result[k], v)
    else
      result[k] = v
    end
  end
  return result
end

function ConfigManager:get(key, default)
  local parts = {}
  for part in key:gmatch("[^%.]+") do table.insert(parts, part) end
  
  local current = self.config
  for _, part in ipairs(parts) do
    if type(current) ~= "table" then return default end
    current = current[part]
    if current == nil then return default end
  end
  return current
end

function ConfigManager:set(key, value)
  local parts = {}
  for part in key:gmatch("[^%.]+") do table.insert(parts, part) end
  
  local current = self.config
  for i = 1, #parts - 1 do
    if type(current[parts[i]]) ~= "table" then
      current[parts[i]] = {}
    end
    current = current[parts[i]]
  end
  current[parts[#parts]] = value
end

function ConfigManager:save(path)
  path = path or self.path
  if not path then return false end
  
  local f = io.open(path, "w")
  if not f then return false end
  f:write(JSON.encode(self.config))
  f:close()
  return true
end

function ConfigManager:validate(schema)
  local errors = {}
  for key, rule in pairs(schema) do
    local value = self:get(key)
    if rule.required and value == nil then
      table.insert(errors, key .. " is required")
    elseif value ~= nil then
      if rule.type and type(value) ~= rule.type then
        table.insert(errors, key .. " should be " .. rule.type)
      end
      if rule.min and tonumber(value) and tonumber(value) < rule.min then
        table.insert(errors, key .. " should be >= " .. rule.min)
      end
      if rule.max and tonumber(value) and tonumber(value) > rule.max then
        table.insert(errors, key .. " should be <= " .. rule.max)
      end
    end
  end
  return errors
end

return ConfigManager
