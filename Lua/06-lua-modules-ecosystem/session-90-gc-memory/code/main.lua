-- جلسه ۹۲ — GC و Memory Management

print("=== Lua Garbage Collection ===\n")

-- === collectgarbage ===
print("collectgarbage options:")
print("  collect — full GC cycle")
print("  count   — memory used (KB)")
print("  step    — incremental step")
print("  setpause/setstepmul — tuning")

print("\nMemory usage demo:")
local mem1 = collectgarbage("count")
print("  start:", string.format("%.1f KB", mem1))

-- allocate
local big = {}
for i = 1, 10000 do
  big[i] = {x=i, y=i*2, z="string" .. i}
end
local mem2 = collectgarbage("count")
print("  after 10k tables:", string.format("%.1f KB", mem2))
print("  delta:", string.format("%.1f KB", mem2 - mem1))

-- release
big = nil
collectgarbage("collect")
local mem3 = collectgarbage("count")
print("  after gc:", string.format("%.1f KB", mem3))

-- === Weak tables ===
print("\n=== Weak Tables ===")

-- weak keys: اگر key فقط در این table باشد، حذف می‌شود
local weakKeys = setmetatable({}, {__mode = "k"})
local key1 = {id=1}
local key2 = {id=2}
weakKeys[key1] = "value1"
weakKeys[key2] = "value2"

print("  before gc:")
for k, v in pairs(weakKeys) do
  print("    " .. v)
end

key2 = nil  -- key2 دیگر reference ندارد
collectgarbage("collect")

print("  after gc (key2 released):")
for k, v in pairs(weakKeys) do
  print("    " .. v)
end

-- weak values
local weakValues = setmetatable({}, {__mode = "v"})
local obj = {data="important"}
weakValues["a"] = obj
weakValues["b"] = {temp="temporary"}

obj = nil  -- obj دیگر reference ندارد
collectgarbage("collect")

print("  weak values after gc:")
print("    a:", weakValues["a"])  -- nil (obj released)
print("    b:", weakValues["b"])  -- table (still referenced by table itself? no — weak)

-- === Memory leak patterns ===
print("\n=== Memory Leak Patterns ===")

-- pattern 1: closure capturing large data
local function makeClosure()
  local bigData = {}
  for i = 1, 1000 do bigData[i] = "data" .. i end
  return function() return #bigData end
end

local closures = {}
for i = 1, 10 do
  table.insert(closures, makeClosure())
end
print("  10 closures each holding 1000 strings")

-- pattern 2: string concat in loop
print("\n  string concat in loop:")
local s = ""
for i = 1, 10000 do
  s = s .. i  -- creates new string each time
end
print("  final length:", #s)

-- better: table.concat
local parts = {}
for i = 1, 10000 do parts[i] = tostring(i) end
local s2 = table.concat(parts)
print("  table.concat length:", #s2)

-- pattern 3: table growth
local t = {}
for i = 1, 100000 do t[i] = i end
print("\n  table with 100k entries created")
t = nil
collectgarbage("collect")
print("  released and gc'd")

-- === GC tuning ===
print("\n=== GC Tuning ===")
print("  collectgarbage('setpause', 200) — less frequent GC")
print("  collectgarbage('setstepmul', 200) — faster GC steps")
print("  برای real-time: کمتر GC، برای memory: بیشتر GC")

print("\nSESSION92-OK")
