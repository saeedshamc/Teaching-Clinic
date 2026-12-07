-- پروژهٔ جلسه ۹۲ — تست cache
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Cache = require("cache")

local cache = Cache.new(5)

print("=== Cache Test ===")
print("memory before:", collectgarbage("count"), "KB")

-- set/get
cache:set("key1", "value1")
cache:set("key2", {data="object"})
cache:set("key3", 42)

print("get key1:", cache:get("key1"))
print("get key2:", cache:get("key2").data)
print("get missing:", cache:get("nope"))

-- fill to capacity
for i = 4, 10 do
  cache:set("key" .. i, "value" .. i)
end
print("size after fill:", cache:size())

-- stats
local stats = cache:stats()
print("hits:", stats.hits, "misses:", stats.misses)
print("hit rate:", string.format("%.1f%%", stats.hitRate))
print("memory:", stats.memory, "KB")

-- gc
collectgarbage("collect")
print("memory after gc:", collectgarbage("count"), "KB")

print("DONE")
