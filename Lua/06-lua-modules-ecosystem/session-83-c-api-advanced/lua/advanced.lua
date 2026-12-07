-- advanced.lua — اجرا شده توسط C
print("=== C API Advanced Demo ===")

-- Point userdata
local p = Point.new(10, 20)
print("point:", p)
print("x:", p:get_x(), "y:", p:get_y())
p:move(5, -3)
print("after move:", p)

-- Registry
store_value("my_key", {data = "stored value"})
local retrieved = get_value("my_key")
print("retrieved:", retrieved.data)

-- Coroutine
local function mycoroutine()
  print("coroutine: started")
  coroutine.yield("paused")
  print("coroutine: resumed")
  return "result"
end

local result = resume_coroutine(mycoroutine)
print("coroutine result:", result)

-- cleanup test
p = nil
collectgarbage("collect")
print("gc done")
