-- پروژهٔ جلسه ۶۴ — تست unicode utils
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local U = require("unicode_utils")

local s = "سلام دنیا"
print("original:", s)
print("chars:", U.charCount(s))
print("bytes:", #s)
print("charAt(1):", U.charAt(s, 1))
print("charAt(5):", U.charAt(s, 5))
print("reversed:", U.reverse(s))
print("truncated:", U.truncate(s, 5))

local long = "این یک متن طولانی برای تست است"
print("long truncated:", U.truncate(long, 10))
print("DONE")
