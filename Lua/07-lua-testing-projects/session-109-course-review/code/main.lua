-- جلسهٔ مرور — جمع‌بندی دوره
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Lua Course Review ===")

-- تست مفاهیم کلیدی

print("\n--- Types ---")
print("nil: " .. type(nil))
print("boolean: " .. type(true))
print("number: " .. type(42))
print("string: " .. type("hello"))
print("table: " .. type({}))
print("function: " .. type(function() end))

print("\n--- Tables ---")
local arr = {10, 20, 30}
local dict = {name="test", value=42}
print("Array: " .. table.concat(arr, ", "))
print("Dict name: " .. dict.name)
print("Dict value: " .. dict.value)

print("\n--- Functions & Closures ---")
local function makeCounter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end
local c = makeCounter()
print("Counter: " .. c() .. ", " .. c() .. ", " .. c())

print("\n--- OOP with Metatables ---")
local Animal = {}
Animal.__index = Animal
function Animal.new(name)
  return setmetatable({name=name}, Animal)
end
function Animal:speak()
  return self.name .. " makes a sound"
end
local dog = Animal.new("Dog")
print(dog:speak())

print("\n--- Coroutines ---")
local co = coroutine.create(function()
  print("  Inside coroutine")
  coroutine.yield("yielded")
  print("  Resumed")
end)
local ok, result = coroutine.resume(co)
print("  Resume 1: " .. tostring(result))
coroutine.resume(co)

print("\n--- String Functions ---")
local s = "Hello, World!"
print("Upper: " .. string.upper(s))
print("Lower: " .. string.lower(s))
print("Sub: " .. s:sub(1, 5))
print("Len: " .. #s)

print("\n--- Table Functions ---")
local t = {3, 1, 4, 1, 5, 9, 2, 6}
table.sort(t)
print("Sorted: " .. table.concat(t, ", "))
print("Concat: " .. table.concat({"a", "b", "c"}, "-"))

print("\n--- Error Handling ---")
local ok, err = pcall(function() error("test error") end)
print("pcall result: " .. tostring(ok) .. ", error: " .. tostring(err))

print("\n=== Course Complete! ===")
print("SESSION-REVIEW-OK")
