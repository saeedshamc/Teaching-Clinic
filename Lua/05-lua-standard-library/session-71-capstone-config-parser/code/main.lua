-- جلسه ۷۱ — Capstone: Config Parser

local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

print("=== config file ===")
local config_text = [[
# Application config
debug = true
log_level = info
max_retries = 3

[server]
host = "localhost"
port = 8080
ssl = false

[database]
host = ${DB_HOST}
port = 5432
name = myapp
user = admin
password = ${DB_PASSWORD}

[features]
enable_cache = true
enable_metrics = false
cache_ttl = 3600
]]

print("=== parse ===")
local Config = require("config")
local cfg = Config.new()
cfg:parse(config_text)

print("\n=== values ===")
print("debug:", cfg:get("debug"))
print("log_level:", cfg:get("log_level"))
print("server.host:", cfg:get("server.host"))
print("server.port:", cfg:get("server.port"))
print("server.ssl:", cfg:get("server.ssl"))
print("database.host:", cfg:get("database.host"))
print("features.cache_ttl:", cfg:get("features.cache_ttl"))

print("\n=== types ===")
print("debug type:", type(cfg:get("debug")))
print("port type:", type(cfg:get("server.port")))
print("max_retries type:", type(cfg:get("max_retries")))

print("\n=== defaults ===")
cfg:setDefault("timeout", 30)
print("timeout (default):", cfg:get("timeout"))
print("existing (not default):", cfg:get("debug"))

print("\n=== sections ===")
for _, section in ipairs(cfg:sections()) do
  print("section:", section)
end

print("\n=== keys in section ===")
for _, key in ipairs(cfg:keys("server")) do
  print("  server." .. key, "=", cfg:get("server." .. key))
end

print("\n=== validation ===")
cfg:validate({
  required = {"server.host", "server.port"},
  types = {
    ["server.port"] = "number",
    ["debug"] = "boolean",
  }
})

print("\n=== toString ===")
print(cfg:toString())

print("\nSESSION71-OK")
