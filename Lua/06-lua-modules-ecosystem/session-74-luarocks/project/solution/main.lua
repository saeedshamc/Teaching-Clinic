-- پروژهٔ جلسه ۷۶ — تست package manager
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local PkgManager = require("package_manager")

local pm = PkgManager.new()
pm:install("busted", "2.0")
pm:install("luasocket", "3.0")
pm:install("lua-cjson", "2.1")
pm:install("inspect", "3.1")

print("=== list ===")
pm:list()

print("\n=== remove ===")
pm:remove("inspect")
pm:list()

print("\n=== lockfile ===")
pm:saveLockfile("test.lock")

local pm2 = PkgManager.new()
pm2:loadLockfile("test.lock")
pm2:list()

os.remove("test.lock")
print("DONE")
