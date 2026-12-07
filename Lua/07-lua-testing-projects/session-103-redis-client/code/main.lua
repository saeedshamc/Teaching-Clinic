-- جلسه ۱۰۵ — Redis Client Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Redis Client Demo ===")

local MockServer = require("mock_server")
local Redis = require("redis")

-- ساخت mock server
local server = MockServer.new({port=6390})
server:start()

-- اتصال client
local client = Redis.new({host="localhost", port=6390})
client:connect()

print("\n--- Basic Commands ---")
print("PING: " .. client:ping())

print("\n--- String Commands ---")
client:set("name", "Alice")
client:set("age", "30")
print("GET name: " .. tostring(client:get("name")))
print("GET age: " .. tostring(client:get("age")))
print("EXISTS name: " .. client:exists("name"))
print("EXISTS missing: " .. client:exists("missing"))

client:incr("counter")
client:incr("counter")
client:incr("counter")
print("Counter after 3 INCR: " .. client:get("counter"))

print("\n--- Hash Commands ---")
client:hset("user:1", "name", "Bob")
client:hset("user:1", "email", "bob@test.com")
client:hset("user:1", "age", "25")
print("HGETALL user:1:")
local user = client:hgetall("user:1")
for k, v in pairs(user) do
  print("  " .. k .. " = " .. v)
end

print("\n--- List Commands ---")
client:rpush("tasks", "task1")
client:rpush("tasks", "task2")
client:rpush("tasks", "task3")
print("LRANGE tasks: " .. table.concat(client:lrange("tasks", 0, -1), ", "))
print("LLEN tasks: " .. client:llen("tasks"))

print("\n--- Key Commands ---")
print("KEYS user:*: " .. table.concat(client:keys("user:*"), ", "))
client:del("name")
print("EXISTS name after DEL: " .. client:exists("name"))

print("\n--- TTL Commands ---")
client:set("temp", "value")
client:expire("temp", 100)
print("TTL temp: " .. client:ttl("temp"))

print("\nSESSION105-OK")

client:disconnect()
server:stop()
