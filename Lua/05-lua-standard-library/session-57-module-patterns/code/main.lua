-- جلسه ۵۷ — Module Patterns
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

print("=== Table module ===")
local tabmod = require("table_mod")
tabmod.set("key", "value")
print("get:", tabmod.get("key"))

print("\n=== Function module (singleton state) ===")
local counter = require("counter_mod")
print("count:", counter())
print("count:", counter())

print("\n=== Multiple returns ===")
local multi = require("multi_mod")
multi.alpha()
multi.beta()

print("\n=== Module با private state ===")
local bank = require("bank_mod")
bank.deposit(100)
bank.deposit(50)
print("balance:", bank.getBalance())
print("history count:", #bank.getHistory())

print("\n=== Module metatable ===")
local obj = require("obj_mod")
local instance = obj.new("test")
print(instance:describe())

print("\nSESSION57-OK")
