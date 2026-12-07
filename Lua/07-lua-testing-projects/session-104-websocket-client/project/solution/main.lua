-- پروژهٔ جلسه ۱۰۶ — Complete WebSocket Client Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local MockServer = require("mock_server")
local WebSocket = require("websocket")

print("=== Complete WebSocket Client ===")

local server = MockServer.new()
server:start()

local ws = WebSocket.new({
  url = "ws://localhost:8080/chat",
  protocols = {"chat", "v1"},
  onmessage = function(msg) print("  [event] " .. msg) end,
  onclose = function() print("  [event] closed") end,
})
ws:connect()

print("Connected: " .. tostring(ws.connected))

ws:send("Hello!")
ws:send("Test message")

-- دریافت چند پیام
for i = 1, 4 do
  local msg = ws:receive()
  if msg then print("Received: " .. msg) end
end

ws:ping()
ws:receive()  -- pong

ws:close(1000, "Done")
print("\nDONE")
server:stop()
