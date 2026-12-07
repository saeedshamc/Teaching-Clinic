-- mock_server.lua — Mock WebSocket server for testing
local MockServer = {}
MockServer.__index = MockServer

local Frame = require("websocket.frame")

MockWSServers = MockWSServers or {}

function MockServer.new(port)
  local s = setmetatable({
    port = port or 8080,
    messages = {},
    clients = {},
    handshakeDone = false,
  }, MockServer)
  MockWSServers[s.port] = s
  return s
end

function MockServer:start()
  print("[MockWebSocket] Started on ws://localhost:8080")
end

function MockServer:stop()
  print("[MockWebSocket] Stopped")
end

function MockServer:receive(data)
  -- client handshake request
  if data:match("GET") and data:match("Upgrade") then
    self.handshakeDone = true
    return data
  end
  
  -- decode frame from client
  local frame, pos = Frame.decode(data)
  if frame then
    if frame.opcode == Frame.OPCODES.TEXT then
      print("[MockWS] Client sent: " .. frame.payload)
      -- schedule response
      table.insert(self.messages, "Echo: " .. frame.payload)
      table.insert(self.messages, "Server time: " .. os.time())
      table.insert(self.messages, "Message " .. #self.messages)
    elseif frame.opcode == Frame.OPCODES.PING then
      -- will respond with pong
      table.insert(self.clients, {type="pong", payload=frame.payload})
    elseif frame.opcode == Frame.OPCODES.CLOSE then
      print("[MockWS] Client closed")
    end
  end
end

function MockServer:sendHandshakeResponse()
  return "HTTP/1.1 101 Switching Protocols\r\n" ..
         "Upgrade: websocket\r\n" ..
         "Connection: Upgrade\r\n" ..
         "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=\r\n" ..
         "\r\n"
end

function MockServer:receiveMessage()
  -- check for pong first
  if #self.clients > 0 then
    local msg = table.remove(self.clients, 1)
    return Frame.encode(Frame.OPCODES.PONG, msg.payload or "", false)
  end
  
  -- check for text messages
  if #self.messages > 0 then
    local msg = table.remove(self.messages, 1)
    return Frame.encode(Frame.OPCODES.TEXT, msg, false)
  end
  
  return nil
end

return MockServer
