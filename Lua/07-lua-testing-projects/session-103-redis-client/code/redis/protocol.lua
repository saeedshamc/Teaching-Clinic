-- redis/protocol.lua — RESP protocol encode/decode
local Protocol = {}

-- === Encode ===
function Protocol.encodeCommand(...)
  local args = {...}
  local parts = {"*" .. #args .. "\r\n"}
  
  for _, arg in ipairs(args) do
    local s = tostring(arg)
    table.insert(parts, "$" .. #s .. "\r\n" .. s .. "\r\n")
  end
  
  return table.concat(parts)
end

-- === Decode ===
function Protocol.decode(reader)
  local line = reader:readLine()
  if not line then return nil end
  
  local prefix = line:sub(1, 1)
  local rest = line:sub(2)
  
  if prefix == "+" then
    -- simple string
    return rest
  elseif prefix == "-" then
    -- error
    error("Redis error: " .. rest)
  elseif prefix == ":" then
    -- integer
    return tonumber(rest)
  elseif prefix == "$" then
    -- bulk string
    local len = tonumber(rest)
    if len == -1 then return nil end
    local data = reader.read(len + 2)  -- + \r\n
    return data:sub(1, -3)
  elseif prefix == "*" then
    -- array
    local count = tonumber(rest)
    if count == -1 then return nil end
    local arr = {}
    for i = 1, count do
      arr[i] = Protocol.decode(reader)
    end
    return arr
  end
  
  return nil
end

-- === Reader wrapper ===
function Protocol.newReader(socket)
  return {
    readLine = function()
      local line = socket:receive("*l")
      return line
    end,
    read = function(n)
      return socket:receive(n)
    end,
  }
end

return Protocol
