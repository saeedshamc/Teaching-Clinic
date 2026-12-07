-- پروژهٔ جلسه ۵۹ — تست file logger
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Logger = require("file_logger")
local log = Logger.new("test.log", 5)
log:open()

log:info("application started")
log:debug("debug message")
log:warn("warning message")
log:error("error message")
log:info("another info")
log:info("line 6 - triggers rotation")
log:info("after rotation")

log:close()
print("log file written")
print("DONE")
