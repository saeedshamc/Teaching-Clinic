-- config_parser.lua — Mini Config Parser
local Parser = {}
Parser.__index = Parser

function Parser.new()
  return setmetatable({_config = {}, _section = nil}, Parser)
end

function Parser:parseLine(line)
  -- حذف comments
  line = line:gsub("#.*$", ""):gsub("//.*$", "")
  line = line:match("^%s*(.-)%s*$")  -- trim
  if line == "" then return end
  -- section
  local section = line:match("^%[(.-)%]$")
  if section then
    self._section = section
    self._config[section] = self._config[section] or {}
    return
  end
  -- key=value
  local key, value = line:match("^(%w+)%s*=%s*(.+)$")
  if key and value then
    value = value:gsub("^['\"]", ""):gsub("['\"]$", "")
    if self._section then
      self._config[self._section][key] = value
    else
      self._config[key] = value
    end
  end
end

function Parser:parse(text)
  for line in text:gmatch("[^\n]+") do
    self:parseLine(line)
  end
  return self._config
end

function Parser:parseFile(path)
  local f = io.open(path, "r")
  if not f then return nil, "cannot open file" end
  local text = f:read("*a")
  f:close()
  return self:parse(text)
end

function Parser:get(key, section)
  if section then
    return self._config[section] and self._config[section][key]
  end
  return self._config[key]
end

return Parser
