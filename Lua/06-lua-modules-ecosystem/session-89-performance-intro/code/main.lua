-- جلسه ۹۱ — Performance: Benchmark
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Bench = require("benchmark")

print("=== Lua Performance Benchmarks ===\n")

local bench = Bench.new()

-- ۱. table.concat vs string concat
print("1. String concatenation:")
local parts = {}
for i = 1, 1000 do parts[i] = "item" .. i end

bench:run("concat operator", 1000, function()
  local s = ""
  for i = 1, 100 do s = s .. parts[i] end
end)

bench:run("table.concat", 1000, function()
  local s = table.concat(parts, ",", 1, 100)
end)

-- ۲. pairs vs ipairs
local array = {}
for i = 1, 10000 do array[i] = i end

print("\n2. Iteration:")
bench:run("pairs", 100, function()
  local sum = 0
  for k, v in pairs(array) do sum = sum + v end
end)

bench:run("ipairs", 100, function()
  local sum = 0
  for i, v in ipairs(array) do sum = sum + v end
end)

-- ۳. local vs global
print("\n3. Variable access:")
local localVar = 42
globalVar = 42

bench:run("local variable", 1000000, function()
  local x = localVar + 1
end)

bench:run("global variable", 1000000, function()
  local x = globalVar + 1
end)

-- ۴. function call overhead
local function simpleFn() return 42 end
local t = {fn = simpleFn}

print("\n4. Function calls:")
bench:run("direct call", 1000000, function()
  simpleFn()
end)

bench:run("method call", 1000000, function()
  t:fn()
end)

-- ۵. table operations
print("\n5. Table operations:")
bench:run("table.insert", 100000, function()
  local t = {}
  for i = 1, 100 do table.insert(t, i) end
end)

bench:run("direct index", 100000, function()
  local t = {}
  for i = 1, 100 do t[i] = i end
end)

-- ۶. string operations
print("\n6. String operations:")
bench:run("string.format", 100000, function()
  string.format("%d-%s-%.2f", 42, "test", 3.14)
end)

bench:run("concat", 100000, function()
  local s = "val: " .. 42 .. "-" .. "test"
end)

-- گزارش
bench:report()

print("\nSESSION91-OK")
