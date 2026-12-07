-- redis/connection.lua — Socket connection management
local Connection = {}
Connection.__index = Connection

local Protocol = require("redis.protocol")

function Connection.new(opts)
  opts = opts or {}
  return setmetatable({
    host = opts.host or "localhost",
    port = opts.port or 6379,
    timeout = opts.timeout or 5000,
    socket = nil,
  }, Connection)
end

function Connection:connect()
  -- در real از luasocket استفاده می‌شود
  -- اینجا mock برای تست
  local ok, sock = pcall(function()
    local socket = require("socket")
    local s = socket.tcp()
    s:settimeout(self.timeout / 1000)
    s:connect(self.host, self.port)
    return s
  end)
  
  if not ok then
    -- fallback به mock برای standalone
    self.socket = MockSocket.new(self.host, self.port)
  else
    self.socket = sock
  end
  
  self.reader = Protocol.newReader(self.socket)
  return self
end

function Connection:sendCommand(...)
  local cmd = Protocol.encodeCommand(...)
  self.socket:send(cmd)
  return Protocol.decode(self.reader)
end

function Connection:close()
  if self.socket then
    self.socket:close()
    self.socket = nil
  end
end

-- Mock socket برای standalone testing
MockSocket = {}
MockSocket.__index = MockSocket

function MockSocket.new(host, port)
  return setmetatable({
    host = host,
    port = port,
    buffer = "",
    server = nil,
  }, MockSocket)
end

function MockSocket:setServer(server)
  self.server = server
end

function MockSocket:send(data)
  -- mock: پاسخ فوری از server ثبت‌شده روی این port
  local server = _G.MockServers and _G.MockServers[self.port]
  if server then
    local response = server:handle(data)
    self.buffer = self.buffer .. response
  end
end

function MockSocket:receive(pattern)
  if pattern == "*l" then
    local line, rest = self.buffer:match("^([^\r\n]*)\r?\n?(.*)$")
    if line then
      self.buffer = rest or ""
      return line
    end
    return nil
  else
    local n = tonumber(pattern)
    if n and #self.buffer >= n then
      local data = self.buffer:sub(1, n)
      self.buffer = self.buffer:sub(n + 1)
      return data
    end
    return nil
  end
end

function MockSocket:close()
  self.buffer = ""
end

return Connection
