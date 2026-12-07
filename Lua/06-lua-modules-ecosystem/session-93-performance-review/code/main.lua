-- جلسه ۹۵ — Performance Review

print("=== Lua Performance Review ===\n")

-- === Benchmark نهایی ===
print("Quick benchmarks:")

local function bench(name, fn, n)
  n = n or 100000
  collectgarbage("collect")
  local t = os.clock()
  for i = 1, n do fn() end
  local elapsed = os.clock() - t
  print(string.format("  %-30s %10.0f ops/sec", name, n/elapsed))
end

-- string
bench("concat operator", function()
  local s = "a" .. "b" .. "c"
end)
bench("table.concat", function()
  table.concat({"a","b","c"})
end)

-- math
local sin = math.sin
bench("math.sin (global)", function() math.sin(1) end)
bench("math.sin (local)", function() sin(1) end)

-- iteration
local arr = {}
for i = 1, 100 do arr[i] = i end
bench("pairs", function()
  for k, v in pairs(arr) do end
end, 10000)
bench("numeric for", function()
  for i = 1, #arr do local v = arr[i] end
end, 10000)
bench("ipairs", function()
  for i, v in ipairs(arr) do end
end, 10000)

-- table
bench("table.insert", function()
  local t = {}
  table.insert(t, 1)
end)
bench("direct assign", function()
  local t = {}
  t[1] = 1
end)

-- function
local function fn() return 1 end
bench("function call", function() fn() end)

print("\n=== Performance Rules ===")
print("1. Profile first, optimize second")
print("2. Local cache hot functions")
print("3. table.concat for string building")
print("4. numeric for for arrays")
print("5. Object pool for frequent allocation")
print("6. Weak tables for caches")
print("7. Memoize expensive computations")
print("8. GC tune for real-time")

print("\n=== Anti-patterns ===")
print("- s = s .. x in loop → O(n²)")
print("- global function calls in hot loop")
print("- pairs() for array iteration")
print("- creating tables in inner loop")
print("- string.format for simple concat")

print("\n=== When NOT to optimize ===")
print("- Premature optimization")
print("- Readability over micro-optimization")
print("- One-time setup code")
print("- Rarely-executed paths")

print("\nSESSION95-OK")
