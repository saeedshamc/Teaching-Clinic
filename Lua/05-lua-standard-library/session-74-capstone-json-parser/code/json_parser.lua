-- json_parser.lua — JSON Parser/Encoder (capstone)
local JSON = {}

-- Decoder
local function skipWhitespace(str, pos)
  local len = #str
  while pos <= len do
    local c = str:sub(pos, pos)
    if c == " " or c == "\t" or c == "\n" or c == "\r" then
      pos = pos + 1
    else
      break
    end
  end
  return pos
end

local function parseString(str, pos)
  -- pos points to opening quote
  pos = pos + 1
  local result = {}
  local len = #str
  
  while pos <= len do
    local c = str:sub(pos, pos)
    if c == '"' then
      return table.concat(result), pos + 1
    elseif c == "\\" then
      pos = pos + 1
      local esc = str:sub(pos, pos)
      if esc == '"' then table.insert(result, '"')
      elseif esc == "\\" then table.insert(result, "\\")
      elseif esc == "/" then table.insert(result, "/")
      elseif esc == "b" then table.insert(result, "\b")
      elseif esc == "f" then table.insert(result, "\f")
      elseif esc == "n" then table.insert(result, "\n")
      elseif esc == "r" then table.insert(result, "\r")
      elseif esc == "t" then table.insert(result, "\t")
      elseif esc == "u" then
        -- unicode escape — simplified: skip 4 hex digits
        local hex = str:sub(pos+1, pos+4)
        local code = tonumber(hex, 16)
        if code and code < 128 then
          table.insert(result, string.char(code))
        else
          table.insert(result, "?") -- placeholder for non-ASCII
        end
        pos = pos + 4
      else
        table.insert(result, esc)
      end
      pos = pos + 1
    else
      table.insert(result, c)
      pos = pos + 1
    end
  end
  return nil, pos -- unterminated string
end

local function parseNumber(str, pos)
  local len = #str
  local start = pos
  -- match JSON number: -?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?
  local numStr = str:match("^%-?%d+%.?%d*[eE]?[+-]?%d*", pos)
  if not numStr then return nil, pos end
  pos = pos + #numStr
  local num = tonumber(numStr)
  if not num then return nil, pos end
  return num, pos
end

local parseValue -- forward declaration

local function parseArray(str, pos)
  pos = pos + 1 -- skip [
  pos = skipWhitespace(str, pos)
  local arr = {}
  
  if str:sub(pos, pos) == "]" then
    return arr, pos + 1
  end
  
  while pos <= #str do
    local value
    value, pos = parseValue(str, pos)
    if value == nil and str:sub(pos-1, pos-1) ~= "n" then
      -- could be null or error
      if str:sub(pos, pos+3) == "null" then
        table.insert(arr, nil) -- JSON null -> Lua nil (will be removed)
        pos = pos + 4
      else
        return nil, pos
      end
    else
      table.insert(arr, value)
    end
    
    pos = skipWhitespace(str, pos)
    local c = str:sub(pos, pos)
    if c == "," then
      pos = pos + 1
      pos = skipWhitespace(str, pos)
    elseif c == "]" then
      return arr, pos + 1
    else
      return nil, pos
    end
  end
  return nil, pos
end

local function parseObject(str, pos)
  pos = pos + 1 -- skip {
  pos = skipWhitespace(str, pos)
  local obj = {}
  
  if str:sub(pos, pos) == "}" then
    return obj, pos + 1
  end
  
  while pos <= #str do
    pos = skipWhitespace(str, pos)
    if str:sub(pos, pos) ~= '"' then return nil, pos end
    
    local key
    key, pos = parseString(str, pos)
    if not key then return nil, pos end
    
    pos = skipWhitespace(str, pos)
    if str:sub(pos, pos) ~= ":" then return nil, pos end
    pos = pos + 1
    pos = skipWhitespace(str, pos)
    
    local value
    value, pos = parseValue(str, pos)
    obj[key] = value
    
    pos = skipWhitespace(str, pos)
    local c = str:sub(pos, pos)
    if c == "," then
      pos = pos + 1
    elseif c == "}" then
      return obj, pos + 1
    else
      return nil, pos
    end
  end
  return nil, pos
end

parseValue = function(str, pos)
  pos = skipWhitespace(str, pos)
  local c = str:sub(pos, pos)
  
  if c == '"' then
    return parseString(str, pos)
  elseif c == "{" then
    return parseObject(str, pos)
  elseif c == "[" then
    return parseArray(str, pos)
  elseif c == "t" then
    if str:sub(pos, pos+3) == "true" then return true, pos + 4 end
  elseif c == "f" then
    if str:sub(pos, pos+4) == "false" then return false, pos + 5 end
  elseif c == "n" then
    if str:sub(pos, pos+3) == "null" then return nil, pos + 4 end
  else
    return parseNumber(str, pos)
  end
  return nil, pos
end

function JSON.decode(str)
  if type(str) ~= "string" then return nil end
  local value, pos = parseValue(str, 1)
  pos = skipWhitespace(str, pos)
  if pos <= #str then return nil end -- trailing garbage
  return value
end

-- Encoder
local function encodeString(s)
  return '"' .. s:gsub('["\\%c]', function(c)
    if c == '"' then return '\\"'
    elseif c == "\\" then return "\\\\"
    elseif c == "\n" then return "\\n"
    elseif c == "\r" then return "\\r"
    elseif c == "\t" then return "\\t"
    else return string.format("\\u%04x", c:byte()) end
  end) .. '"'
end

local function encodeValue(v, seen)
  local t = type(v)
  if t == "string" then return encodeString(v)
  elseif t == "number" then
    if v ~= v then return "null" end -- NaN
    if v == math.huge or v == -math.huge then return "null" end
    if v == math.floor(v) and math.abs(v) < 1e15 then
      return string.format("%d", v)
    else
      return string.format("%.14g", v)
    end
  elseif t == "boolean" then return tostring(v)
  elseif t == "nil" then return "null"
  elseif t == "table" then
    if seen[v] then error("circular reference") end
    seen[v] = true
    
    -- check if array or object
    local isArray = true
    local maxKey = 0
    for k in pairs(v) do
      if type(k) ~= "number" or k < 1 or k ~= math.floor(k) then
        isArray = false
        break
      end
      if k > maxKey then maxKey = k end
    end
    
    local parts = {}
    if isArray and maxKey > 0 then
      for i = 1, maxKey do
        table.insert(parts, encodeValue(v[i], seen))
      end
      seen[v] = nil
      return "[" .. table.concat(parts, ",") .. "]"
    elseif isArray and maxKey == 0 then
      seen[v] = nil
      return "[]"
    else
      for k, val in pairs(v) do
        table.insert(parts, encodeString(tostring(k)) .. ":" .. encodeValue(val, seen))
      end
      seen[v] = nil
      table.sort(parts)
      return "{" .. table.concat(parts, ",") .. "}"
    end
  end
  return "null"
end

function JSON.encode(v)
  return encodeValue(v, {})
end

return JSON
