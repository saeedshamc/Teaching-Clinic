-- جلسه ۳۶ — Metatable intro

print("=== Metatable basics ===")

local mt = {name = "my metatable"}
local t = setmetatable({}, mt)

print("getmetatable == mt:", getmetatable(t) == mt)
print("mt.name:", mt.name)

-- metatable برای همهٔ جداول?
local t2 = setmetatable({}, mt)
print("shared mt:", getmetatable(t2) == getmetatable(t))

print("\n=== protected metatable ===")
local protected = setmetatable({}, {__metatable = "locked"})
print("getmetatable(protected):", getmetatable(protected))

print("\n=== metatable برای stringها ===")
local s = "hello"
print("string metatable:", getmetatable(s))
print("('').upper exists:", ("").upper ~= nil)

print("\n=== ساخت جدول با متادیتا ===")
local vec_mt = {
  __index = function(self, key)
    print("accessing missing key:", key)
    return "default"
  end
}
local vec = setmetatable({x = 1, y = 2}, vec_mt)
print("vec.x:", vec.x)
print("vec.missing:", vec.missing)

print("\n=== raw access ===")
local raw = setmetatable({}, {
  __index = function() return "intercepted" end
})
print("raw.missing:", raw.missing)
print("rawget:", rawget(raw, "missing"))

print("\nSESSION36-OK")
