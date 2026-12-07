-- mock_server.lua — Mock Redis server for testing
local MockServer = {}
MockServer.__index = MockServer

MockServers = MockServers or {}

function MockServer.new(opts)
  opts = opts or {}
  local s = setmetatable({
    port = opts.port or 6379,
    data = {},
    running = false,
  }, MockServer)
  MockServers[s.port] = s
  return s
end

function MockServer:start()
  self.running = true
  print(string.format("[MockRedis] Started on port %d", self.port))
end

function MockServer:stop()
  self.running = false
  print("[MockRedis] Stopped")
end

-- RESP decoder ساده
function MockServer:decodeCommand(data)
  local pos = 1
  local function readLine()
    local s, e = data:find("\r\n", pos, true)
    if not s then return nil end
    local line = data:sub(pos, s - 1)
    pos = e + 1
    return line
  end
  
  local function readBytes(n)
    local s = data:sub(pos, pos + n - 1)
    pos = pos + n
    return s
  end
  
  local line = readLine()
  if not line then return {} end
  
  local count = tonumber(line:sub(2))
  local args = {}
  for i = 1, count do
    local lenLine = readLine()
    local len = tonumber(lenLine:sub(2))
    local arg = readBytes(len)
    pos = pos + 2  -- skip \r\n
    table.insert(args, arg)
  end
  
  return args
end

-- RESP encoder
function MockServer:encodeResponse(value)
  local t = type(value)
  if t == "nil" then
    return "$-1\r\n"
  elseif t == "boolean" then
    if value then return ":1\r\n" else return ":0\r\n" end
  elseif t == "number" then
    return ":" .. value .. "\r\n"
  elseif t == "string" then
    return "$" .. #value .. "\r\n" .. value .. "\r\n"
  elseif t == "table" then
    if #value == 0 then return "*0\r\n" end
    local parts = {"*" .. #value .. "\r\n"}
    for _, v in ipairs(value) do
      table.insert(parts, self:encodeResponse(v))
    end
    return table.concat(parts)
  end
  return "$-1\r\n"
end

-- command handler
function MockServer:handle(data)
  local args = self:decodeCommand(data)
  if #args == 0 then return "+OK\r\n" end
  
  local cmd = args[1]:upper()
  
  if cmd == "PING" then
    return "+PONG\r\n"
  elseif cmd == "SET" then
    self.data[args[2]] = args[3]
    return "+OK\r\n"
  elseif cmd == "GET" then
    return self:encodeResponse(self.data[args[2]])
  elseif cmd == "DEL" then
    local count = 0
    for i = 2, #args do
      if self.data[args[i]] then
        self.data[args[i]] = nil
        count = count + 1
      end
    end
    return ":" .. count .. "\r\n"
  elseif cmd == "EXISTS" then
    return ":" .. (self.data[args[2]] and 1 or 0) .. "\r\n"
  elseif cmd == "INCR" then
    local key = args[2]
    self.data[key] = tostring((tonumber(self.data[key]) or 0) + 1)
    return ":" .. self.data[key] .. "\r\n"
  elseif cmd == "EXPIRE" then
    return ":1\r\n"
  elseif cmd == "TTL" then
    return ":" .. (args[2] and 100 or -1) .. "\r\n"
  elseif cmd == "HSET" then
    local key = args[2]
    if not self.data[key] then self.data[key] = {} end
    self.data[key][args[3]] = args[4]
    return ":1\r\n"
  elseif cmd == "HGET" then
    local h = self.data[args[2]]
    return self:encodeResponse(h and h[args[3]])
  elseif cmd == "HGETALL" then
    local h = self.data[args[2]] or {}
    local result = {}
    for k, v in pairs(h) do
      table.insert(result, k)
      table.insert(result, v)
    end
    return self:encodeResponse(result)
  elseif cmd == "HLEN" then
    local h = self.data[args[2]] or {}
    local n = 0
    for _ in pairs(h) do n = n + 1 end
    return ":" .. n .. "\r\n"
  elseif cmd == "RPUSH" then
    local key = args[2]
    if not self.data[key] then self.data[key] = {} end
    for i = 3, #args do
      table.insert(self.data[key], args[i])
    end
    return ":" .. #self.data[key] .. "\r\n"
  elseif cmd == "LPUSH" then
    local key = args[2]
    if not self.data[key] then self.data[key] = {} end
    for i = 3, #args do
      table.insert(self.data[key], 1, args[i])
    end
    return ":" .. #self.data[key] .. "\r\n"
  elseif cmd == "LRANGE" then
    local list = self.data[args[2]] or {}
    local start = tonumber(args[3]) or 0
    local stop = tonumber(args[4]) or -1
    if stop < 0 then stop = #list + stop + 1 end
    local result = {}
    for i = start + 1, math.min(stop, #list) do
      table.insert(result, list[i])
    end
    return self:encodeResponse(result)
  elseif cmd == "LLEN" then
    local list = self.data[args[2]] or {}
    return ":" .. #list .. "\r\n"
  elseif cmd == "KEYS" then
    local pattern = args[2] or "*"
    local result = {}
    for k in pairs(self.data) do
      if k:match(pattern:gsub("%*", ".*")) then
        table.insert(result, k)
      end
    end
    return self:encodeResponse(result)
  elseif cmd == "TYPE" then
    local v = self.data[args[2]]
    if not v then return "+none\r\n"
    elseif type(v) == "table" then
      -- check if hash or list
      if #v > 0 then return "+list\r\n" else return "+hash\r\n" end
    else
      return "+string\r\n"
    end
  elseif cmd == "AUTH" or cmd == "SELECT" then
    return "+OK\r\n"
  end
  
  return "-ERR unknown command '" .. cmd .. "'\r\n"
end

return MockServer
