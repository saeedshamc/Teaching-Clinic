-- پروژهٔ جلسه ۵۶ — تست utility library
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local string_utils = require("string_utils")
local math_utils = require("math_utils")
local table_utils = require("table_utils")

print("trim:", string_utils.trim("  hello  "))
print("split:", table.concat(string_utils.split("a,b,c", ","), "|"))
print("startsWith:", string_utils.startsWith("hello", "he"))
print("endsWith:", string_utils.endsWith("hello", "lo"))

print("clamp:", math_utils.clamp(15, 0, 10))
print("lerp:", math_utils.lerp(0, 100, 0.5))

local nums = {1, 2, 3, 4, 5}
print("map:", table.concat(table_utils.map(nums, function(x) return x * 2 end), ","))
print("filter:", table.concat(table_utils.filter(nums, function(x) return x % 2 == 0 end), ","))
print("reduce:", table_utils.reduce(nums, function(a, b) return a + b end, 0))
print("DONE")
