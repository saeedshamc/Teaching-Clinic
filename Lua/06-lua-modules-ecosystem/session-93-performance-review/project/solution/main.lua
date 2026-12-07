-- پروژهٔ جلسه ۹۵ — تست optimized library
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Lib = require("lib")

print("=== Optimized Library Test ===")

-- List
local list = Lib.List.new(100)
for i = 1, 1000 do list:push(i) end
print("List size:", list:len())
print("List[500]:", list:get(500))
print("pop:", list:pop())
print("after pop:", list:len())

-- Map
local map = Lib.Map.new()
map:set("name", "test")
map:set("version", "1.0")
print("Map size:", map:count())
print("Map name:", map:get("name"))
map:delete("version")
print("after delete:", map:count())

-- Memoize
local fibCalls = 0
local function countedFib(n)
  fibCalls = fibCalls + 1
  if n <= 1 then return n end
  return countedFib(n-1) + countedFib(n-2)
end
local t1 = os.clock()
countedFib(25)
local t2 = os.clock()

local fastFib
fastFib = Lib.memoize(function(n)
  fibCalls = fibCalls + 1
  if n <= 1 then return n end
  return fastFib(n-1) + fastFib(n-2)
end)
local t3 = os.clock()
fastFib(25)
local t4 = os.clock()
print("slow fib(25):", string.format("%.4f", t2-t1))
print("memo fib(25):", string.format("%.4f", t4-t3))

-- Pool
local pool = Lib.Pool.new(
  function(x) return {x=x, y=0} end,
  function(obj, x) obj.x = x or 0; obj.y = 0 end
)
local o1 = pool:get(10)
local o2 = pool:get(20)
pool:release(o1)
local o3 = pool:get(30)
print("pool size:", pool:size())
print("o3.x (should be 30):", o3.x)

print("\nDONE")
