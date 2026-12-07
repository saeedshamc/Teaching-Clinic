-- irc.lua — IRC Client (real socket + mock fallback)
local IRC = {}
IRC.__index = IRC

function IRC.new(host, port)
  local self = setmetatable({
    host = host or "irc.libera.chat",
    port = port or 6667,
    socket = nil,
    connected = false,
    buffer = "",
  }, IRC)
  return self
end

function IRC:connect()
  -- try luasocket
  local ok, socket = pcall(require, "socket")
  if not ok then
    print("luasocket not available, using mock mode")
    return false
  end
  
  self.socket = socket.tcp()
  self.socket:settimeout(5)
  
  local ok2, err = self.socket:connect(self.host, self.port)
  if not ok2 then
    print("connection failed: " .. tostring(err))
    return false
  end
  
  self.connected = true
  return true
end

function IRC:send(data)
  if self.socket then
    self.socket:send(data .. "\r\n")
  end
end

function IRC:receive()
  if not self.socket then return nil end
  
  local line, err = self.socket:receive()
  if line then return line end
  if err == "timeout" then return nil end
  return nil
end

function IRC:disconnect()
  if self.socket then
    self.socket:close()
    self.socket = nil
  end
  self.connected = false
end

return IRC
