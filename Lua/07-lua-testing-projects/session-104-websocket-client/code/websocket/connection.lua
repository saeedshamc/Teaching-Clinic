-- websocket/connection.lua — Socket connection for WebSocket
local Connection = {}
Connection.__index = Connection

local Frame = require("websocket.frame")

function Connection.new(opts)
  opts = opts or {}
  return setmetatable({
    host = opts.host or "localhost",
    port = opts.port or 80,
    path = opts.path or "/",
    buffer = "",
    mockServer = nil,
  }, Connection)
end

function Connection:setMockServer(server)
  self.mockServer = server
end

local function getServer(self)
  if self.mockServer then return self.mockServer end
  if _G.MockWSServers then
    return _G.MockWSServers[self.port]
  end
  return nil
end

function Connection:send(data)
  local server = getServer(self)
  if server then
    server:receive(data)
  else
    -- real socket implementation
    local socket = require("socket")
    local s = socket.tcp()
    s:connect(self.host, self.port)
    s:send(data)
    s:close()
  end
end

function Connection:receiveHandshake()
  local server = getServer(self)
  if server then
    return server:sendHandshakeResponse()
  end
  return nil
end

function Connection:receiveFrame()
  local server = getServer(self)
  if server then
    local data = server:receiveMessage()
    if not data then return nil end
    return Frame.decode(data)
  end
  return nil
end

return Connection
