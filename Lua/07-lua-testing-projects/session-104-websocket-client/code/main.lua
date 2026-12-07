-- جلسه ۱۰۶ — WebSocket Client Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== WebSocket Client Demo ===")

local MockServer = require("mock_server")
local WebSocket = require("websocket")

-- ساخت mock server
local server = MockServer.new()
server:start()

-- اتصال client
local ws = WebSocket.new({url="ws://localhost:8080/chat"})
ws:connect()

print("\n--- Connection ---")
print("Connected: " .. tostring(ws.connected))
print("URL: " .. ws.url)

print("\n--- Send Messages ---")
ws:send("Hello, server!")
ws:send("How are you?")

print("\n--- Receive Messages ---")
-- سرور چند پیام می‌فرستد
for i = 1, 3 do
  local msg = ws:receive()
  if msg then
    print("  Received: " .. msg)
  end
end

print("\n--- Ping/Pong ---")
ws:ping()
local pong = ws:receive()
print("  Pong received: " .. tostring(pong ~= nil))

print("\n--- Close ---")
ws:close()
print("Connected after close: " .. tostring(ws.connected))

print("\nSESSION106-OK")
server:stop()
