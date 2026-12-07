-- جلسه ۵۶ — require و modules
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

print("=== basic require ===")
local mymod = require("mymod")
print("version:", mymod.version)
print(mymod.hello("Lua"))
print("add:", mymod.add(2, 3))

print("\n=== package.path ===")
print("path:", package.path)

print("\n=== require cached ===")
local m1 = require("mymod")
local m2 = require("mymod")
print("same module:", m1 == m2)

print("\n=== require nonexistent ===")
local ok, err = pcall(function() require("nonexistent") end)
print("error:", err)

print("\n=== module returning function ===")
-- فایل counter.lua برمی‌گرداند function
local counter = require("counter")
print("counter:", counter())
print("counter:", counter())
print("counter:", counter())

print("\nSESSION56-OK")
