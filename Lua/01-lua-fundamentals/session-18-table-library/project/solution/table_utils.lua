-- پروژهٔ جلسه ۱۸ — Table Utils
local function utils()
  -- insert/remove
  local t = {1, 2, 3}
  table.insert(t, 4)
  table.insert(t, 1, 0)
  table.remove(t, 2)
  print("modified:", table.concat(t, ", "))
  
  -- sort
  local nums = {5, 3, 8, 1, 9}
  table.sort(nums)
  print("sorted:", table.concat(nums, ", "))
  table.sort(nums, function(a, b) return a > b end)
  print("desc:", table.concat(nums, ", "))
  
  -- unpack
  local function sum(...)
    local args = table.pack(...)
    local s = 0
    for i = 1, args.n do s = s + args[i] end
    return s
  end
  print("sum:", sum(1, 2, 3, 4))
  
  -- move
  local src = {1, 2, 3, 4, 5}
  local dst = {}
  table.move(src, 1, 5, 1, dst)
  print("moved:", table.concat(dst, ", "))
end
utils()
