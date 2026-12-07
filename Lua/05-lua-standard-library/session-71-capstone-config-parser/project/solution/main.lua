-- پروژهٔ جلسه ۷۱ — تست app config
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local AppConfig = require("app_config")

local app = AppConfig.new("production")
app:loadString("base", [[
app.name = MyApp
app.version = 1.0
debug = false

[server]
host = 0.0.0.0
port = 8080
ssl = true

[database]
host = ${DB_HOST}
port = 5432
name = myapp_production
]])

app:loadString("prod-overrides", [[
[server]
port = 443
ssl = true
]])

app:merge()

print("app.name:", app:get("app.name"))
print("server.port:", app:get("server.port"))
print("server.ssl:", app:get("server.ssl"))
print("database.host:", app:get("database.host"))

local ok, errors = app:validate()
print("validation:", ok)
if not ok then
  for _, e in ipairs(errors) do print(" ", e) end
end

print("server section:", app:section("server").host)
print("DONE")
