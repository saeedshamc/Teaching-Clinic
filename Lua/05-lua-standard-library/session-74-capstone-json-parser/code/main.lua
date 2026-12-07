-- جلسه ۷۴ — Capstone: JSON Parser
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local JSON = require("json_parser")

print("=== decode ===")
local jsonStr = [[{
  "name": "MyApp",
  "version": "1.0.0",
  "debug": true,
  "port": 8080,
  "tags": ["web", "api", "lua"],
  "config": {
    "host": "localhost",
    "ssl": false,
    "timeout": 30
  },
  "users": [
    {"id": 1, "name": "Ali", "admin": true},
    {"id": 2, "name": "Sara", "admin": false}
  ],
  "nullable": null
}]]

local data = JSON.decode(jsonStr)
if data then
  print("name:", data.name)
  print("version:", data.version)
  print("debug:", data.debug)
  print("port:", data.port)
  print("tags:", table.concat(data.tags, ", "))
  print("config.host:", data.config.host)
  print("users count:", #data.users)
  print("user[1]:", data.users[1].name, "admin:", data.users[1].admin)
  print("nullable:", data.nullable)
else
  print("decode failed")
end

print("\n=== encode ===")
local luaTable = {
  name = "TestApp",
  version = "2.0",
  active = true,
  count = 42,
  items = {"a", "b", "c"},
  nested = {key = "value", num = 3.14}
}
local encoded = JSON.encode(luaTable)
print(encoded)

print("\n=== round-trip ===")
local decoded = JSON.decode(encoded)
print("decoded.name:", decoded.name)
print("decoded.items[2]:", decoded.items[2])
print("decoded.nested.num:", decoded.nested.num)

print("\n=== edge cases ===")
-- empty structures
local empty = JSON.decode('{"empty_obj":{},"empty_arr":[]}')
print("empty_obj type:", type(empty.empty_obj))
print("empty_arr type:", type(empty.empty_arr))

-- escape sequences
local escaped = JSON.decode('"hello\\nworld\\t\\"quoted\\""')
print("escaped:", escaped)

-- numbers
local nums = JSON.decode('[1, 2.5, -3, 1e10, 0.001]')
for i, n in ipairs(nums) do print("num["..i.."]:", n) end

print("\nSESSION74-OK")
