-- websocket/init.lua — WebSocket client
local WebSocket = {}
WebSocket.__index = WebSocket

local Frame = require("websocket.frame")
local Handshake = require("websocket.handshake")
local Connection = require("websocket.connection")

function WebSocket.new(opts)
  opts = opts or {}
  return setmetatable({
    url = opts.url or "ws://localhost:8080",
    protocols = opts.protocols or {},
    connected = false,
    connection = nil,
    onmessage = opts.onmessage,
    onclose = opts.onclose,
    onerror = opts.onerror,
  }, WebSocket)
end

function WebSocket:connect()
  -- parse URL
  local host, port, path = self.url:match("^ws://([^:/]+):?(%d*)(/.*)$")
  if not host then
    host, path = self.url:match("^ws://([^/]+)(/.*)$")
    port = "80"
  end
  port = tonumber(port) or 80
  path = path or "/"
  
  self.connection = Connection.new({
    host = host,
    port = port,
    path = path,
    protocols = self.protocols,
  })
  
  -- handshake
  local key = Handshake.generateKey()
  local request = Handshake.buildRequest({
    host = host,
    port = port,
    path = path,
    key = key,
    protocols = self.protocols,
  })
  
  self.connection:send(request)
  local response = self.connection:receiveHandshake()
  
  if not Handshake.validateResponse(response, key) then
    error("WebSocket handshake failed")
  end
  
  self.connected = true
  return self
end

function WebSocket:send(data)
  if not self.connected then error("Not connected") end
  local frame = Frame.encodeText(data)
  self.connection:send(frame)
end

function WebSocket:sendBinary(data)
  if not self.connected then error("Not connected") end
  local frame = Frame.encodeBinary(data)
  self.connection:send(frame)
end

function WebSocket:receive()
  if not self.connected then return nil end
  
  while true do
    local frame = self.connection:receiveFrame()
    if not frame then return nil end
    
    if frame.opcode == Frame.OPCODES.TEXT then
      local msg = frame.payload
      if self.onmessage then self.onmessage(msg) end
      return msg
    elseif frame.opcode == Frame.OPCODES.BINARY then
      if self.onmessage then self.onmessage(frame.payload) end
      return frame.payload
    elseif frame.opcode == Frame.OPCODES.PING then
      -- auto pong
      self.connection:send(Frame.encodePong(frame.payload))
    elseif frame.opcode == Frame.OPCODES.PONG then
      -- pong received
      return "PONG"
    elseif frame.opcode == Frame.OPCODES.CLOSE then
      self.connected = false
      if self.onclose then self.onclose() end
      return nil
    end
  end
end

function WebSocket:ping()
  if not self.connected then return end
  self.connection:send(Frame.encodePing(""))
end

function WebSocket:close(code, reason)
  if not self.connected then return end
  self.connection:send(Frame.encodeClose(code or 1000, reason or ""))
  self.connected = false
end

function WebSocket:disconnect()
  self:close()
end

return WebSocket
