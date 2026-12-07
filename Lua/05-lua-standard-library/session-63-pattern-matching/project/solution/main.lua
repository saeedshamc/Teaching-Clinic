-- پروژهٔ جلسه ۶۳ — تست config parser
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Parser = require("config_parser")
local parser = Parser.new()

local config_text = [[
# This is a comment
debug = true
version = 1.0

[server]
host = "localhost"
port = 8080

[database]
host = "localhost"
port = 5432
user = "admin"
]]

local config = parser:parse(config_text)
print("debug:", config.debug)
print("version:", config.version)
print("server.host:", config.server.host)
print("server.port:", config.server.port)
print("database.user:", config.database.user)
print("DONE")
