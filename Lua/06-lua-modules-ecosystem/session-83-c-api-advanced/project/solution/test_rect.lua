-- test_rect.lua — تست Rectangle از Lua
print("=== Rectangle Test ===")

local r = Rect.new(10, 5)
print("rect:", r)
print("width:", r:get_width())
print("height:", r:get_height())
print("area:", r:area())
print("perimeter:", r:perimeter())

r:set(20, 10)
print("after set:", r)
print("new area:", r:area())

-- چند rect
local rects = {}
for i = 1, 5 do
  table.insert(rects, Rect.new(i*10, i*5))
end
print("\n5 rectangles:")
local totalArea = 0
for _, rect in ipairs(rects) do
  totalArea = totalArea + rect:area()
  print("  " .. tostring(rect))
end
print("total area:", totalArea)

-- gc test
rects = nil
collectgarbage("collect")
print("gc done")
