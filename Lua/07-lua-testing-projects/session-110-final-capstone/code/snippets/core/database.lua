-- snippets/core/database.lua — Persistence
local Database = {}
Database.__index = Database

function Database.new(filename)
  return setmetatable({
    filename = filename or "snippets.json",
  }, Database)
end

-- simple serialization (در real از json.lua استفاده می‌شود)
local function serialize(t)
  if type(t) ~= "table" then return tostring(t) end
  
  local isArray = true
  for k in pairs(t) do
    if type(k) ~= "number" then isArray = false break end
  end
  
  if isArray then
    local parts = {}
    for _, v in ipairs(t) do table.insert(parts, serialize(v)) end
    return "[" .. table.concat(parts, ",") .. "]"
  else
    local parts = {}
    for k, v in pairs(t) do
      local key = type(k) == "string" and ('"' .. k .. '"') or tostring(k)
      table.insert(parts, key .. ":" .. serialize(v))
    end
    return "{" .. table.concat(parts, ",") .. "}"
  end
end

local function deserialize(str)
  -- simplified parser برای demo
  -- در real از json.lua استفاده می‌شود
  if str == "null" or str == "" then return nil end
  if str == "true" then return true end
  if str == "false" then return false end
  if tonumber(str) then return tonumber(str) end
  if str:match('^".*"$') then return str:sub(2, -2) end
  
  -- برای simplicity، از format ساده استفاده می‌کنیم
  return str
end

function Database:save(snippets)
  local data = {}
  for _, s in ipairs(snippets) do
    table.insert(data, {
      id = s.id,
      title = s.title,
      code = s.code,
      language = s.language,
      tags = s.tags,
      createdAt = s.createdAt,
      updatedAt = s.updatedAt,
      favorite = s.favorite,
    })
  end
  
  local f = io.open(self.filename, "w")
  if f then
    f:write(serialize(data))
    f:close()
    return true
  end
  return false
end

function Database:load()
  local f = io.open(self.filename, "r")
  if not f then return nil end
  
  local content = f:read("*a")
  f:close()
  
  -- در real باید JSON decode کامل انجام شود
  -- برای demo، از simple format استفاده می‌کنیم
  local snippets = {}
  
  -- parse simple format: {id,title,code,language,tags}
  for entry in content:gmatch("{([^}]+)}") do
    local snippet = {}
    for field in entry:gmatch("([%w_]+):([^,}]+)") do
      local key, value = field:match("([%w_]+):%s*(.+)")
      if key and value then
        if key == "tags" then
          snippet.tags = {}
          for tag in value:gmatch('"([^"]+)"') do
            table.insert(snippet.tags, tag)
          end
        elseif key == "id" or key == "createdAt" or key == "updatedAt" then
          snippet[key] = tonumber(value)
        elseif key == "favorite" then
          snippet[key] = value == "true"
        else
          snippet[key] = value:gsub('"', "")
        end
      end
    end
    table.insert(snippets, snippet)
  end
  
  return snippets
end

return Database
