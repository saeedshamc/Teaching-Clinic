-- پروژهٔ جلسه ۱۰۵ — Complete Redis Client Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local MockServer = require("mock_server")
local Redis = require("redis")

print("=== Complete Redis Client ===")

local server = MockServer.new()
server:start()

local client = Redis.new()
client:connect()

-- تست comprehensive
client:set("session:1", "abc123")
client:expire("session:1", 3600)
print("Session: " .. client:get("session:1"))
print("TTL: " .. client:ttl("session:1"))

client:hset("config", "theme", "dark")
client:hset("config", "lang", "en")
local config = client:hgetall("config")
print("Config theme: " .. config.theme)

client:rpush("queue", "job1")
client:rpush("queue", "job2")
local jobs = client:lrange("queue", 0, -1)
print("Jobs: " .. table.concat(jobs, ", "))

print("\nAll keys: " .. table.concat(client:keys("*"), ", "))

client:disconnect()
server:stop()
print("\nDONE")
