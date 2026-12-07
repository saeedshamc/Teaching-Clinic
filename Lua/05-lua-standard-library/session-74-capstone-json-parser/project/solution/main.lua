-- پروژهٔ جلسه ۷۴ — تست config manager
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local ConfigManager = require("config_manager")
local JSON = require("json_parser")

-- ساخت default config
local defaults = {
  server = {host = "localhost", port = 8080, ssl = false},
  database = {host = "localhost", port = 5432, name = "app"},
  logging = {level = "info", file = "app.log"}
}
local f = io.open("defaults.json", "w")
f:write(JSON.encode(defaults))
f:close()

-- ساخت user config (override)
local userConfig = {
  server = {port = 9090, ssl = true},
  logging = {level = "debug"}
}
local f2 = io.open("user.json", "w")
f2:write(JSON.encode(userConfig))
f2:close()

local cm = ConfigManager.new("defaults.json")
cm:load("user.json")

print("=== merged config ===")
print("server.host:", cm:get("server.host"))
print("server.port:", cm:get("server.port"))
print("server.ssl:", cm:get("server.ssl"))
print("database.name:", cm:get("database.name"))
print("logging.level:", cm:get("logging.level"))

print("\n=== set/get ===")
cm:set("server.timeout", 30)
print("server.timeout:", cm:get("server.timeout"))

print("\n=== validation ===")
local schema = {
  ["server.port"] = {required = true, type = "number", min = 1, max = 65535},
  ["database.name"] = {required = true, type = "string"},
  ["logging.level"] = {required = true, type = "string"}
}
local errors = cm:validate(schema)
if #errors > 0 then
  print("Validation errors:")
  for _, e in ipairs(errors) do print("  " .. e) end
else
  print("Validation passed")
end

print("\n=== save ===")
cm:save("merged.json")
print("saved to merged.json")

os.remove("defaults.json"); os.remove("user.json"); os.remove("merged.json")
print("DONE")
