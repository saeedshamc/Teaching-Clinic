-- assistant/storage.lua — Persistence
local Storage = {}

-- simple JSON encode/decode (از جلسه ۷۴ می‌توان استفاده کرد)
local function encodeJSON(t)
  if type(t) ~= "table" then return tostring(t) end
  
  local isArray = true
  for k in pairs(t) do
    if type(k) ~= "number" then isArray = false break end
  end
  
  if isArray then
    local parts = {}
    for _, v in ipairs(t) do table.insert(parts, encodeJSON(v)) end
    return "[" .. table.concat(parts, ",") .. "]"
  else
    local parts = {}
    for k, v in pairs(t) do
      local val
      if type(v) == "string" then val = '"' .. v:gsub('"', '\\"') .. '"'
      elseif type(v) == "boolean" then val = tostring(v)
      elseif type(v) == "number" then val = tostring(v)
      elseif type(v) == "table" then val = encodeJSON(v)
      else val = "null" end
      table.insert(parts, '"' .. k .. '":' .. val)
    end
    return "{" .. table.concat(parts, ",") .. "}"
  end
end

-- simple JSON decode (محدود)
local function decodeJSON(str)
  -- در real از json.lua استفاده می‌شود
  -- اینجا simplified version
  if str == "null" then return nil end
  if str == "true" then return true end
  if str == "false" then return false end
  if tonumber(str) then return tonumber(str) end
  if str:match('^".*"$') then return str:sub(2, -2) end
  return str
end

function Storage.load(filename)
  local f = io.open(filename, "r")
  if not f then return nil end
  local content = f:read("*a")
  f:close()
  
  -- در real باید JSON decode کامل انجام شود
  -- برای simplicity، از format ساده استفاده می‌کنیم
  local data = {notes={}, reminders={}, settings={}}
  
  for line in content:gmatch("[^\n]+") do
    local key, value = line:match("^(%w+):%s*(.+)$")
    if key and value then
      -- simplistic parsing
      if key == "notes" then
        for item in value:gmatch("([^,]+)") do
          table.insert(data.notes, item)
        end
      elseif key == "reminders" then
        for item in value:gmatch("([^,]+)") do
          table.insert(data.reminders, item)
        end
      end
    end
  end
  
  return data
end

function Storage.save(filename, data)
  local f = io.open(filename, "w")
  if not f then return false end
  
  -- save as simple key-value format
  local function noteText(n) return type(n) == "table" and (n.text or "") or tostring(n) end
  local function remText(r) return type(r) == "table" and (r.text or "") or tostring(r) end
  local notes = {}
  for _, n in ipairs(data.notes) do table.insert(notes, noteText(n)) end
  local rems = {}
  for _, r in ipairs(data.reminders) do table.insert(rems, remText(r)) end
  f:write("notes: " .. table.concat(notes, ", ") .. "\n")
  f:write("reminders: " .. table.concat(rems, ", ") .. "\n")
  
  f:close()
  return true
end

return Storage
