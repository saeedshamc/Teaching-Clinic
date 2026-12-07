-- جلسه ۹۴ — Optimization Techniques
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Bench = require("benchmark")

print("=== Optimization Techniques ===\n")

local bench = Bench.new()

-- === ۱. Local Caching ===
print("1. Local caching:")

bench:run("global math.sin", 1000000, function()
  math.sin(1.5)
end)

local sin = math.sin
bench:run("local math.sin", 1000000, function()
  sin(1.5)
end)

-- === ۲. String Building ===
print("\n2. String building:")

bench:run("concat in loop", 1000, function()
  local s = ""
  for i = 1, 50 do s = s .. "x" end
end)

bench:run("table.concat", 1000, function()
  local parts = {}
  for i = 1, 50 do parts[i] = "x" end
  table.concat(parts)
end)

-- === ۳. Iteration ===
print("\n3. Iteration:")

local array = {}
for i = 1, 1000 do array[i] = i end

bench:run("pairs on array", 1000, function()
  local sum = 0
  for k, v in pairs(array) do sum = sum + v end
end)

bench:run("numeric for", 1000, function()
  local sum = 0
  for i = 1, #array do sum = sum + array[i] end
end)

bench:run("ipairs", 1000, function()
  local sum = 0
  for i, v in ipairs(array) do sum = sum + v end
end)

-- === ۴. Table Creation ===
print("\n4. Table creation:")

bench:run("new table each time", 100000, function()
  local t = {x=1, y=2}
end)

local reusable = {x=0, y=0}
bench:run("reuse table", 100000, function()
  reusable.x = 1; reusable.y = 2
end)

-- === ۵. Function Call ===
print("\n5. Function calls:")

local function globalFn() return 42 end
_G.testFn = globalFn

bench:run("local function", 1000000, function()
  globalFn()
end)

local cachedFn = globalFn
bench:run("cached function", 1000000, function()
  cachedFn()
end)

-- === ۶. Memoization ===
print("\n6. Memoization:")

local function fibonacci(n)
  if n <= 1 then return n end
  return fibonacci(n-1) + fibonacci(n-2)
end

local memo = {}
local function fibMemo(n)
  if memo[n] then return memo[n] end
  if n <= 1 then return n end
  memo[n] = fibMemo(n-1) + fibMemo(n-2)
  return memo[n]
end

local t1 = os.clock()
fibonacci(25)
local t2 = os.clock()
fibMemo(25)
local t3 = os.clock()
print(string.format("  fibonacci(25): %.3fs", t2 - t1))
print(string.format("  fibMemo(25):   %.3fs", t3 - t2))

bench:report()

print("\nSESSION94-OK")
