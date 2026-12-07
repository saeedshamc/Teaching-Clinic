-- پروژهٔ جلسه ۸۶ — تست file manager
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local fm = require("filemanager")
fm:run(arg)
print("DONE")
