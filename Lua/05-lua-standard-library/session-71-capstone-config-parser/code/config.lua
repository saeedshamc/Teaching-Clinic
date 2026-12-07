-- config.lua — Config Parser (capstone)
local Config = {}
Config.__index = Config

function Config.new()
  return setmetatable({
    _data = {},
    _defaults = {},
    _sections = {},
    _currentSection = nil,
  }, Config)
end

local function coerce(value)
  value = value:match("^%s*(.-)%s*$")
  -- boolean
  if value == "true" then return true end
  if value == "false" then return false end
  -- number
  local num = tonumber(value)
  if num then return num end
  -- quoted string
  if value:match("^['\"].*['\"]$") then
    return value:sub(2, -2)
  end
  -- env var expansion
  value = value:gsub("%${([^}]+)}", function(var)
    return os.getenv(var) or ""
  end)
  return value
end

function Config:set(key, value)
  self._data[key] = value
end

function Config:get(key, default)
  if self._data[key] ~= nil then return self._data[key] end
  if self._defaults[key] ~= nil then return self._defaults[key] end
  return default
end

function Config:setDefault(key, value)
  self._defaults[key] = value
end

function Config:parse(text)
  for line in text:gmatch("[^\r\n]+") do
    -- remove comments
    line = line:gsub("#.*$", ""):gsub("//.*$", "")
    line = line:match("^%s*(.-)%s*$")
    if line ~= "" then
      -- section
      local section = line:match("^%[(.-)%]$")
      if section then
        self._currentSection = section
        self._sections[section] = true
      else
        -- key=value
        local key, value = line:match("^([%w_%.%-]+)%s*=%s*(.+)$")
        if key and value then
          if self._currentSection then
            key = self._currentSection .. "." .. key
          end
          self:set(key, coerce(value))
        end
      end
    end
  end
  return self
end

function Config:parseFile(path)
  local f = io.open(path, "r")
  if not f then return nil, "cannot open: " .. path end
  local text = f:read("*a")
  f:close()
  return self:parse(text)
end

function Config:sections()
  local result = {}
  for s in pairs(self._sections) do table.insert(result, s) end
  table.sort(result)
  return result
end

function Config:keys(section)
  local prefix = section .. "."
  local result = {}
  for k in pairs(self._data) do
    if k:sub(1, #prefix) == prefix then
      table.insert(result, k:sub(#prefix + 1))
    end
  end
  table.sort(result)
  return result
end

function Config:validate(rules)
  local errors = {}
  if rules.required then
    for _, key in ipairs(rules.required) do
      if self:get(key) == nil then
        table.insert(errors, "missing required: " .. key)
      end
    end
  end
  if rules.types then
    for key, expectedType in pairs(rules.types) do
      local value = self:get(key)
      if value ~= nil and type(value) ~= expectedType then
        table.insert(errors, key .. " should be " .. expectedType .. ", got " .. type(value))
      end
    end
  end
  return #errors == 0, errors
end

function Config:toString()
  local lines = {}
  local currentSection = nil
  for k, v in pairs(self._data) do
    local section, key = k:match("^([^.]+)%.(.+)$")
    if section then
      if section ~= currentSection then
        table.insert(lines, "[" .. section .. "]")
        currentSection = section
      end
      table.insert(lines, key .. " = " .. tostring(v))
    else
      if currentSection then
        table.insert(lines, "")
        currentSection = nil
      end
      table.insert(lines, k .. " = " .. tostring(v))
    end
  end
  return table.concat(lines, "\n")
end

return Config
