-- پروژهٔ جلسه ۵۷ — تست logger
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local logger = require("logger")

logger.setLevel("debug")
logger.debug("debug message")
logger.info("info message")
logger.warn("warning message")
logger.error("error message")

logger.setLevel("warn")
logger.debug("hidden debug")
logger.info("hidden info")
logger.warn("visible warn")

print("DONE")
